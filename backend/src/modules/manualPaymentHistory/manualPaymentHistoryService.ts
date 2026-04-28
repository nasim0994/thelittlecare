import httpStatus from 'http-status';
import AppError from '../../errors/AppError';
import { IManualPaymentHistory } from './manualPaymentHistoryInterface';
import { ManualPaymentHistory } from './manualPaymentHistoryModel';
import QueryBuilder from '../../builders/QueryBuilder';
import mongoose from 'mongoose';
import { Order } from '../order/orderModel';

export const addManualPaymentHistoryService = async (
  data: IManualPaymentHistory,
) => {
  const result = await ManualPaymentHistory.create(data);
  return result;
};

export const getAllManualPaymentHistoryService = async (
  query: Record<string, unknown>,
) => {
  const result = new QueryBuilder(
    ManualPaymentHistory.find().populate(
      'order',
      'customer totalPrice invoiceNumber',
    ),
    query,
  )
    .search(['accountNumber', 'transactionId', 'paymentMethod'])
    .filter()
    .sort()
    .paginate()
    .fields();

  const meta = await result.countTotal();
  const data = await result.modelQuery;

  return {
    meta,
    data,
  };
};

export const getSingleManualPaymentHistoryService = async (id: string) => {
  const result = await ManualPaymentHistory.findById(id);
  return result;
};

export const updateManualPaymentHistoryService = async (
  id: string,
  data: IManualPaymentHistory,
) => {
  const isExist = await ManualPaymentHistory.findById(id);
  if (!isExist)
    throw new AppError(
      httpStatus.NOT_FOUND,
      'Manual Payment History not found !',
    );

  const result = await ManualPaymentHistory.findByIdAndUpdate(id, data, {
    new: true,
  });
  return result;
};

export const deleteManualPaymentHistoryService = async (id: string) => {
  const isExist = await ManualPaymentHistory.findById(id);
  if (!isExist)
    throw new AppError(
      httpStatus.NOT_FOUND,
      'Manual Payment History not found !',
    );

  await ManualPaymentHistory.findByIdAndDelete(id);
  return true;
};

export const updateManualPaymentHistoryStatusService = async (
  id: string,
  newStatus: string,
) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const payment = await ManualPaymentHistory.findById(id).session(session);
    if (!payment) throw new AppError(httpStatus.NOT_FOUND, 'Payment not found');

    payment.status = newStatus;
    await payment.save({ session });

    const order = await Order.findById(payment?.order).session(session);
    if (!order) throw new AppError(httpStatus.NOT_FOUND, 'Order not found');

    if (newStatus === 'approved') {
      order.isPaid = true;
      order.transactionId = payment.transactionId;
      order.status = 'confirm';
    } else if (newStatus === 'pending' || newStatus === 'rejected') {
      order.isPaid = false;
      order.transactionId = '';
    }

    await order.save({ session });

    await session.commitTransaction();
    session.endSession();

    return payment;
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    throw error;
  }
};
