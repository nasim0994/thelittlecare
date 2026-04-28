import httpStatus from 'http-status';
import QueryBuilder from '../../../builders/QueryBuilder';
import AppError from '../../../errors/AppError';
import { IFundTransfer } from './fundTransferInterface';
import { FundTransfer } from './fundTransferModel';
import mongoose from 'mongoose';
import { PaymentMethod } from '../paymentMethod/paymentMethodModel';

export const addFundTransferService = async (data: IFundTransfer) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const { fromPaymentMethod, toPaymentMethod, amount } = data;

    if (fromPaymentMethod === toPaymentMethod) {
      throw new AppError(
        httpStatus.BAD_REQUEST,
        'Cannot transfer to the same payment method',
      );
    }

    // Fetch payment methods
    const fromPM =
      await PaymentMethod.findById(fromPaymentMethod).session(session);
    const toPM = await PaymentMethod.findById(toPaymentMethod).session(session);

    if (!fromPM || !toPM) {
      throw new AppError(httpStatus.BAD_REQUEST, 'Invalid payment method ID');
    }

    // Check sufficient balance
    if (fromPM?.balance < amount) {
      throw new AppError(
        httpStatus.BAD_REQUEST,
        'Insufficient balance in source payment method',
      );
    }

    // Update balances
    await PaymentMethod.findByIdAndUpdate(
      fromPaymentMethod,
      { $inc: { balance: -amount } },
      { session },
    );
    await PaymentMethod.findByIdAndUpdate(
      toPaymentMethod,
      { $inc: { balance: amount } },
      { session },
    );

    // save fund transfer record
    const fundTransferRecord = await FundTransfer.create([data], { session });

    await session.commitTransaction();
    session.endSession();

    return fundTransferRecord[0];
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    throw error;
  }
};

export const getAllFundTransferService = async (
  query: Record<string, unknown>,
) => {
  const result = new QueryBuilder(
    FundTransfer.find().populate('fromPaymentMethod toPaymentMethod', 'name'),
    query,
  )
    .sort()
    .paginate()
    .filter()
    .search(['refModel']);
  const meta = await result.countTotal();
  const data = await result.modelQuery;

  return {
    meta,
    data,
  };
};

export const getSingleFundTransferService = async (id: string) => {
  const result = await FundTransfer.findById(id);
  return result;
};

export const updateFundTransferService = async (
  id: string,
  data: IFundTransfer,
) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const oldTransfer = await FundTransfer.findById(id).session(session);
    if (!oldTransfer)
      throw new AppError(httpStatus.NOT_FOUND, 'Fund Transfer not found');

    const oldAmount = oldTransfer.amount;
    const oldFrom = oldTransfer.fromPaymentMethod.toString();
    const oldTo = oldTransfer.toPaymentMethod.toString();

    const newAmount = data.amount;
    const newFrom = data.fromPaymentMethod.toString();
    const newTo = data.toPaymentMethod.toString();

    // Validate payment methods exist
    const fromPM = await PaymentMethod.findById(newFrom).session(session);
    const toPM = await PaymentMethod.findById(newTo).session(session);

    if (!fromPM || !toPM) {
      throw new AppError(httpStatus.BAD_REQUEST, 'Invalid payment method ID');
    }

    // Step 1: Rollback old balances
    await PaymentMethod.findByIdAndUpdate(
      oldFrom,
      { $inc: { balance: oldAmount } },
      { session },
    );
    await PaymentMethod.findByIdAndUpdate(
      oldTo,
      { $inc: { balance: -oldAmount } },
      { session },
    );

    // Step 2: Apply new balances
    if (fromPM.balance < newAmount) {
      throw new AppError(
        httpStatus.BAD_REQUEST,
        'Insufficient balance in source payment method',
      );
    }

    await PaymentMethod.findByIdAndUpdate(
      newFrom,
      { $inc: { balance: -newAmount } },
      { session },
    );
    await PaymentMethod.findByIdAndUpdate(
      newTo,
      { $inc: { balance: newAmount } },
      { session },
    );

    // Step 4: Update FundTransfer record
    const updatedTransfer = await FundTransfer.findByIdAndUpdate(id, data, {
      new: true,
      session,
    });

    await session.commitTransaction();
    session.endSession();

    return updatedTransfer;
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    throw error;
  }
};

export const deleteFundTransferService = async (id: string) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const transfer = await FundTransfer.findById(id).session(session);
    if (!transfer)
      throw new AppError(httpStatus.NOT_FOUND, 'FundTransfer not found!');

    const { fromPaymentMethod, toPaymentMethod, amount } = transfer;

    // Rollback balances
    await PaymentMethod.findByIdAndUpdate(
      fromPaymentMethod,
      { $inc: { balance: amount } },
      { session },
    );

    await PaymentMethod.findByIdAndUpdate(
      toPaymentMethod,
      { $inc: { balance: -amount } },
      { session },
    );

    // delete fund transfer
    const deletedTransfer =
      await FundTransfer.findByIdAndDelete(id).session(session);

    await session.commitTransaction();
    session.endSession();

    return deletedTransfer;
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    throw error;
  }
};
