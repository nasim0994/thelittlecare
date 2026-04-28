import httpStatus from 'http-status';
import { IPaymentMethod } from './paymentMethodInterface';
import { PaymentMethod } from './paymentMethodModel';
import QueryBuilder from '../../../builders/QueryBuilder';
import AppError from '../../../errors/AppError';

export const addPaymentMethodService = async (data: IPaymentMethod) => {
  const result = await PaymentMethod.create(data);
  return result;
};

export const getAllPaymentMethodService = async (
  query: Record<string, unknown>,
) => {
  const result = new QueryBuilder(PaymentMethod.find(), query)
    .sort()
    .paginate()
    .filter()
    .search(['name', 'storeName', 'phone']);
  const meta = await result.countTotal();
  const data = await result.modelQuery;

  return {
    meta,
    data,
  };
};

export const getSinglePaymentMethodService = async (id: string) => {
  const result = await PaymentMethod.findById(id);
  return result;
};

export const updatePaymentMethodService = async (
  id: string,
  data: IPaymentMethod,
) => {
  const isExist = await PaymentMethod.findById(id);
  if (!isExist)
    throw new AppError(httpStatus.NOT_FOUND, 'Payment Method not found!');

  const result = await PaymentMethod.findByIdAndUpdate(id, data, { new: true });
  return result;
};

export const deletePaymentMethodService = async (id: string) => {
  const isExist = await PaymentMethod.findById(id);
  if (!isExist)
    throw new AppError(httpStatus.NOT_FOUND, 'PaymentMethod not found!');

  // soft delete
  const result = await PaymentMethod.findByIdAndUpdate(id, { isActive: false });
  return result;
};
