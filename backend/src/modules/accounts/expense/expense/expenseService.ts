import httpStatus from 'http-status';
import { IExpense } from './expenseInterface';
import { Expense } from './expenseModel';
import QueryBuilder from '../../../../builders/QueryBuilder';
import AppError from '../../../../errors/AppError';
import mongoose from 'mongoose';
import { PaymentMethod } from '../../paymentMethod/paymentMethodModel';
import { Transaction } from '../../transaction/transactionModel';

const generateInvoiceNumber = async (): Promise<string> => {
  const lastExpense = await Expense.findOne().sort({ createdAt: -1 });

  let nextNumber = 1;

  if (lastExpense?.invoice) {
    nextNumber = parseInt(lastExpense.invoice, 10) + 1;
  }

  return String(nextNumber).padStart(2, '0');
};

export const createExpenseService = async (data: IExpense) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    // Get next invoice number
    const invoice = await generateInvoiceNumber();

    // Validate payment method
    const paymentMethod = await PaymentMethod.findById(
      data.paymentMethod,
    ).session(session);
    if (!paymentMethod) {
      throw new AppError(httpStatus.BAD_REQUEST, 'Invalid payment method');
    }

    // Create expense
    const expense = await Expense.create([{ ...data, invoice }], { session });

    // Decrease balance
    await PaymentMethod.findByIdAndUpdate(
      data.paymentMethod,
      { $inc: { balance: -data.amount } },
      { session },
    );

    // Create Transaction
    await Transaction.create(
      [
        {
          date: data?.date,
          refModel: 'Expense',
          refId: expense[0]?._id,
          paymentMethod: data?.paymentMethod,
          amount: data.amount,
          type: 'debit',
          note: '',
        },
      ],
      { session },
    );

    await session.commitTransaction();
    session.endSession();

    return expense[0];
  } catch (err) {
    await session.abortTransaction();
    session.endSession();
    throw err;
  }
};

export const getAllExpenseService = async (query: Record<string, unknown>) => {
  const ExpenseQuery = new QueryBuilder(
    Expense.find().populate('addedBy category paymentMethod', 'name'),
    query,
  )
    .search([])
    .filter()
    .sort()
    .paginate()
    .fields();

  const meta = await ExpenseQuery.countTotal();
  const data = await ExpenseQuery.modelQuery;

  const ExpenseQueryForTotals = new QueryBuilder(
    Expense.find({}, { amount: 1 }),
    query,
  )
    .search([])
    .filter();

  const allFilteredExpenses = await ExpenseQueryForTotals.modelQuery;

  const totalAmount = allFilteredExpenses.reduce(
    (sum, payment: any) => sum + (payment.amount || 0),
    0,
  );

  return {
    meta,
    data,
    totalAmount,
  };
};

export const getExpenseByIdService = async (id: string) => {
  const result = await Expense.findById(id).populate(
    'category addedBy paymentMethod',
    'name',
  );
  return result;
};

export const updateExpenseService = async (id: string, data: IExpense) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const oldExpense = await Expense.findById(id).session(session);
    if (!oldExpense) {
      throw new AppError(httpStatus.NOT_FOUND, 'Expense not found');
    }

    const oldAmount = oldExpense.amount;
    const oldPM = oldExpense.paymentMethod.toString();

    const newAmount = data.amount;
    const newPM = data.paymentMethod.toString();

    // Validate new payment method
    const newPaymentMethod =
      await PaymentMethod.findById(newPM).session(session);
    if (!newPaymentMethod) {
      throw new AppError(httpStatus.BAD_REQUEST, 'Invalid payment method');
    }

    // CASE–1: payment method changed
    if (oldPM !== newPM) {
      // old payment method refund
      await PaymentMethod.findByIdAndUpdate(
        oldPM,
        { $inc: { balance: oldAmount } },
        { session },
      );

      // new payment method deduction
      await PaymentMethod.findByIdAndUpdate(
        newPM,
        { $inc: { balance: -newAmount } },
        { session },
      );
    }

    // CASE–2: same payment method
    else {
      const difference = newAmount - oldAmount;

      // difference + হলে more deduction, - হলে refund
      if (difference !== 0) {
        await PaymentMethod.findByIdAndUpdate(
          oldPM,
          { $inc: { balance: -difference } },
          { session },
        );
      }
    }

    // Update expense
    const updated = await Expense.findByIdAndUpdate(id, data, {
      new: true,
      session,
    });

    // update or create transaction
    const transaction = await Transaction.findOne({
      refModel: 'Expense',
      refId: id,
    }).session(session);

    if (transaction) {
      transaction.amount = newAmount;
      transaction.paymentMethod = new mongoose.Types.ObjectId(newPM);
      transaction.date = data?.date;
      transaction.note = '';
      transaction.type = 'debit';
      await transaction.save({ session });
    } else {
      await Transaction.create(
        [
          {
            date: data?.date,
            refModel: 'Expense',
            refId: id,
            paymentMethod: new mongoose.Types.ObjectId(newPM),
            amount: newAmount,
            type: 'debit',
            note: '',
          },
        ],
        { session },
      );
    }

    await session.commitTransaction();
    session.endSession();

    return updated;
  } catch (err) {
    await session.abortTransaction();
    session.endSession();
    throw err;
  }
};

export const deleteExpenseService = async (id: string) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const expense = await Expense.findById(id).session(session);
    if (!expense) {
      throw new AppError(httpStatus.NOT_FOUND, 'Expense not found');
    }

    const paymentMethodId = expense.paymentMethod;
    const amount = expense.amount;

    // return money back
    await PaymentMethod.findByIdAndUpdate(
      paymentMethodId,
      { $inc: { balance: amount } },
      { session },
    );

    await Expense.findByIdAndDelete(id, { session });

    // Delete associated transaction
    await Transaction.findOneAndDelete({
      refModel: 'Expense',
      refId: id,
    }).session(session);

    await session.commitTransaction();
    session.endSession();

    return { message: 'Expense deleted successfully' };
  } catch (err) {
    await session.abortTransaction();
    session.endSession();
    throw err;
  }
};
