import httpStatus from 'http-status';
import QueryBuilder from '../../../builders/QueryBuilder';
import AppError from '../../../errors/AppError';
import { ITransaction } from './transactionInterface';
import { Transaction } from './transactionModel';

export const addTransactionService = async (data: ITransaction) => {
  const result = await Transaction.create(data);
  return result;
};

export const getAllTransactionService = async (
  query: Record<string, unknown>,
) => {
  const result = new QueryBuilder(
    Transaction.find().populate('paymentMethod', 'name'),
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

export const getSingleTransactionService = async (id: string) => {
  const result = await Transaction.findById(id);
  return result;
};

export const updateTransactionService = async (
  id: string,
  data: ITransaction,
) => {
  const isExist = await Transaction.findById(id);
  if (!isExist)
    throw new AppError(httpStatus.NOT_FOUND, 'Payment Method not found!');

  const result = await Transaction.findByIdAndUpdate(id, data, { new: true });
  return result;
};

export const deleteTransactionService = async (id: string) => {
  const isExist = await Transaction.findById(id);
  if (!isExist)
    throw new AppError(httpStatus.NOT_FOUND, 'Transaction not found!');

  // soft delete
  const result = await Transaction.findByIdAndUpdate(id, { isActive: false });
  return result;
};
