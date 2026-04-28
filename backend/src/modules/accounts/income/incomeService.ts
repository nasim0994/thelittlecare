import httpStatus from 'http-status';
import QueryBuilder from '../../../builders/QueryBuilder';
import AppError from '../../../errors/AppError';
import { PaymentMethod } from '../paymentMethod/paymentMethodModel';
import mongoose from 'mongoose';
import { IIncome } from './incomeInterface';
import { Income } from './incomeModel';
import { Transaction } from '../transaction/transactionModel';

export const createIncomeService = async (data: IIncome) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const paymentMethod = await PaymentMethod.findById(
      data.paymentMethod,
    ).session(session);

    if (!paymentMethod) {
      throw new AppError(httpStatus.BAD_REQUEST, 'Invalid payment method ID');
    }

    // Income Insert
    const income = await Income.create([data], { session });

    // Payment Method Update (balance increase)
    await PaymentMethod.findByIdAndUpdate(
      data.paymentMethod,
      { $inc: { balance: data.amount } },
      { session },
    );

    // Create Transaction
    await Transaction.create(
      [
        {
          date: data?.date,
          refModel: 'Income',
          refId: income[0]?._id,
          paymentMethod: data?.paymentMethod,
          amount: data.amount,
          type: 'credit',
          note: '',
        },
      ],
      { session },
    );

    // Commit Transaction
    await session.commitTransaction();
    session.endSession();

    return income;
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    throw error;
  }
};

export const getAllIncomeService = async (query: Record<string, unknown>) => {
  const LeadQuery = new QueryBuilder(
    Income.find().populate('addedBy updatedBy paymentMethod', 'name'),
    query,
  )
    .search([])
    .filter()
    .sort()
    .paginate()
    .fields();

  const meta = await LeadQuery.countTotal();
  const data = await LeadQuery.modelQuery;

  const IncomeQueryForTotals = new QueryBuilder(
    Income.find({}, { amount: 1 }),
    query,
  )
    .search([])
    .filter();

  const allFilteredIncomes = await IncomeQueryForTotals.modelQuery;

  const totalAmount = allFilteredIncomes.reduce(
    (sum, payment: any) => sum + (payment.amount || 0),
    0,
  );

  return {
    meta,
    data,
    totalAmount,
  };
};

export const getByIdIncomeService = async (id: string) => {
  const result = await Income.findById(id).populate(
    'addedBy updatedBy paymentMethod',
    'name',
  );
  return result;
};

export const updateIncomeService = async (id: string, data: IIncome) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    // Old Income exists?
    const oldIncome = await Income.findById(id).session(session);
    if (!oldIncome) {
      throw new AppError(httpStatus.NOT_FOUND, 'Income not found');
    }

    const oldAmount = oldIncome.amount;
    const oldPaymentMethod = oldIncome.paymentMethod.toString();

    const newAmount = data.amount;
    const newPaymentMethod = data.paymentMethod.toString();

    // Validate new payment method exists
    const newPM =
      await PaymentMethod.findById(newPaymentMethod).session(session);
    if (!newPM) {
      throw new AppError(
        httpStatus.BAD_REQUEST,
        'Invalid new payment method ID',
      );
    }

    // PaymentMethod changed
    if (oldPaymentMethod !== newPaymentMethod) {
      await PaymentMethod.findByIdAndUpdate(
        oldPaymentMethod,
        { $inc: { balance: -oldAmount } },
        { session },
      );

      await PaymentMethod.findByIdAndUpdate(
        newPaymentMethod,
        { $inc: { balance: newAmount } },
        { session },
      );
    }

    // Same payment method → Only amount adjust
    else {
      const difference = newAmount - oldAmount;

      if (difference !== 0) {
        await PaymentMethod.findByIdAndUpdate(
          oldPaymentMethod,
          { $inc: { balance: difference } },
          { session },
        );
      }
    }

    // update Income
    const updatedIncome = await Income.findByIdAndUpdate(id, data, {
      new: true,
      session,
    });

    // update or create transaction
    const transaction = await Transaction.findOne({
      refModel: 'Income',
      refId: id,
    }).session(session);

    if (transaction) {
      transaction.amount = newAmount;
      transaction.paymentMethod = new mongoose.Types.ObjectId(newPaymentMethod);
      transaction.date = data?.date;
      transaction.note = '';
      transaction.type = 'credit';
      await transaction.save({ session });
    } else {
      await Transaction.create(
        [
          {
            date: data?.date,
            refModel: 'Income',
            refId: id,
            paymentMethod: new mongoose.Types.ObjectId(newPaymentMethod),
            amount: newAmount,
            type: 'credit',
            note: '',
          },
        ],
        { session },
      );
    }

    await session.commitTransaction();
    session.endSession();

    return updatedIncome;
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    throw error;
  }
};

export const deleteIncomeService = async (id: string) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    // Find Income
    const income = await Income.findById(id).session(session);
    if (!income) {
      throw new AppError(httpStatus.NOT_FOUND, 'Income not found');
    }

    const amount = income.amount;
    const paymentMethodId = income.paymentMethod;

    // PaymentMethod update: balance decrease
    await PaymentMethod.findByIdAndUpdate(
      paymentMethodId,
      { $inc: { balance: -amount } },
      { session },
    );

    // Delete associated transaction
    await Transaction.findOneAndDelete({
      refModel: 'Income',
      refId: id,
    }).session(session);

    // Delete the Income
    const deleted = await Income.findByIdAndDelete(id, { session });

    // Commit
    await session.commitTransaction();
    session.endSession();

    return deleted;
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    throw error;
  }
};
