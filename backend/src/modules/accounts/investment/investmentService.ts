import httpStatus from 'http-status';
import { IInvestment } from './investmentInterface';
import { Investment } from './investmentModel';
import QueryBuilder from '../../../builders/QueryBuilder';
import AppError from '../../../errors/AppError';
import { PaymentMethod } from '../paymentMethod/paymentMethodModel';
import mongoose from 'mongoose';
import { Transaction } from '../transaction/transactionModel';

export const createInvestmentService = async (data: IInvestment) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const paymentMethod = await PaymentMethod.findById(
      data.paymentMethod,
    ).session(session);

    if (!paymentMethod) {
      throw new AppError(httpStatus.BAD_REQUEST, 'Invalid payment method ID');
    }

    // Investment Insert
    const investment = await Investment.create([data], { session });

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
          refModel: 'Investment',
          refId: investment[0]?._id,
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

    return investment;
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    throw error;
  }
};

export const getAllInvestmentService = async (
  query: Record<string, unknown>,
) => {
  const LeadQuery = new QueryBuilder(
    Investment.find().populate('addedBy updatedBy paymentMethod', 'name'),
    query,
  )
    .search([])
    .filter()
    .sort()
    .paginate()
    .fields();

  const meta = await LeadQuery.countTotal();
  const data = await LeadQuery.modelQuery;

  const InvestmentQueryForTotals = new QueryBuilder(
    Investment.find({}, { amount: 1 }),
    query,
  )
    .search([])
    .filter();

  const allFilteredInvestments = await InvestmentQueryForTotals.modelQuery;

  const totalAmount = allFilteredInvestments.reduce(
    (sum, payment: any) => sum + (payment.amount || 0),
    0,
  );

  return {
    meta,
    data,
    totalAmount,
  };
};

export const getByIdInvestmentService = async (id: string) => {
  const result = await Investment.findById(id).populate(
    'addedBy updatedBy paymentMethod',
    'name',
  );
  return result;
};

export const updateInvestmentService = async (
  id: string,
  data: IInvestment,
) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    // Old investment exists?
    const oldInvestment = await Investment.findById(id).session(session);
    if (!oldInvestment) {
      throw new AppError(httpStatus.NOT_FOUND, 'Investment not found');
    }

    const oldAmount = oldInvestment.amount;
    const oldPaymentMethod = oldInvestment.paymentMethod.toString();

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

    // update investment
    const updatedInvestment = await Investment.findByIdAndUpdate(id, data, {
      new: true,
      session,
    });

    // update or create transaction
    const transaction = await Transaction.findOne({
      refModel: 'Investment',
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
            refModel: 'Investment',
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

    return updatedInvestment;
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    throw error;
  }
};

export const deleteInvestmentService = async (id: string) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    // Find Investment
    const investment = await Investment.findById(id).session(session);
    if (!investment) {
      throw new AppError(httpStatus.NOT_FOUND, 'Investment not found');
    }

    const amount = investment.amount;
    const paymentMethodId = investment.paymentMethod;

    // PaymentMethod update: balance decrease
    await PaymentMethod.findByIdAndUpdate(
      paymentMethodId,
      { $inc: { balance: -amount } },
      { session },
    );

    // Delete associated transaction
    await Transaction.findOneAndDelete({
      refModel: 'Investment',
      refId: id,
    }).session(session);

    // Delete the investment
    const deleted = await Investment.findByIdAndDelete(id, { session });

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
