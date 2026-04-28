import httpStatus from 'http-status';
import QueryBuilder from '../../../builders/QueryBuilder';
import AppError from '../../../errors/AppError';
import { PaymentMethod } from '../paymentMethod/paymentMethodModel';
import mongoose from 'mongoose';
import { Transaction } from '../transaction/transactionModel';
import { IFund } from './fundInterface';
import { Fund } from './fundModel';

export const createFundService = async (data: IFund) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const paymentMethod = await PaymentMethod.findById(
      data.paymentMethod,
    ).session(session);

    if (!paymentMethod) {
      throw new AppError(httpStatus.BAD_REQUEST, 'Invalid payment method ID');
    }

    // Fund Insert
    const fund = await Fund.create([data], { session });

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
          refModel: 'Fund',
          refId: fund[0]?._id,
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

    return Fund;
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    throw error;
  }
};

export const getAllFundService = async (query: Record<string, unknown>) => {
  const LeadQuery = new QueryBuilder(
    Fund.find().populate('addedBy updatedBy paymentMethod', 'name'),
    query,
  )
    .search([])
    .filter()
    .sort()
    .paginate()
    .fields();

  const meta = await LeadQuery.countTotal();
  const data = await LeadQuery.modelQuery;

  const FundQueryForTotals = new QueryBuilder(
    Fund.find({}, { amount: 1 }),
    query,
  )
    .search([])
    .filter();

  const allFilteredFunds = await FundQueryForTotals.modelQuery;

  const totalAmount = allFilteredFunds.reduce(
    (sum, payment: any) => sum + (payment.amount || 0),
    0,
  );

  return {
    meta,
    data,
    totalAmount,
  };
};

export const getByIdFundService = async (id: string) => {
  const result = await Fund.findById(id).populate(
    'addedBy updatedBy paymentMethod',
    'name',
  );
  return result;
};

export const updateFundService = async (id: string, data: IFund) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    // Old Fund exists?
    const oldFund = await Fund.findById(id).session(session);
    if (!oldFund) {
      throw new AppError(httpStatus.NOT_FOUND, 'Fund not found');
    }

    const oldAmount = oldFund.amount;
    const oldPaymentMethod = oldFund.paymentMethod.toString();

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

    // update Fund
    const updatedFund = await Fund.findByIdAndUpdate(id, data, {
      new: true,
      session,
    });

    // update or create transaction
    const transaction = await Transaction.findOne({
      refModel: 'Fund',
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
            refModel: 'Fund',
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

    return updatedFund;
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    throw error;
  }
};

export const deleteFundService = async (id: string) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    // Find Fund
    const fund = await Fund.findById(id).session(session);
    if (!fund) {
      throw new AppError(httpStatus.NOT_FOUND, 'Fund not found');
    }

    const amount = fund.amount;
    const paymentMethodId = fund.paymentMethod;

    // PaymentMethod update: balance decrease
    await PaymentMethod.findByIdAndUpdate(
      paymentMethodId,
      { $inc: { balance: -amount } },
      { session },
    );

    // Delete associated transaction
    await Transaction.findOneAndDelete({
      refModel: 'Fund',
      refId: id,
    }).session(session);

    // Delete the Fund
    const deleted = await Fund.findByIdAndDelete(id, { session });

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
