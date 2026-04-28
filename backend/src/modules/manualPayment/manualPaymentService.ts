import httpStatus from 'http-status';
import AppError from '../../errors/AppError';
import { IManualPayment } from './manualPaymentInterface';
import { ManualPayment } from './manualPaymentModel';

export const addManualPaymentService = async (data: IManualPayment) => {
  const result = await ManualPayment.create(data);
  return result;
};

export const getAllManualPaymentService = async () => {
  const result = await ManualPayment.find({});
  return result;
};

export const getSingleManualPaymentService = async (id: string) => {
  const result = await ManualPayment.findById(id);
  return result;
};

export const updateManualPaymentService = async (
  id: string,
  data: IManualPayment,
) => {
  const isExist = await ManualPayment.findById(id);
  if (!isExist)
    throw new AppError(httpStatus.NOT_FOUND, 'ManualPayment not found !');

  const result = await ManualPayment.findByIdAndUpdate(id, data, { new: true });
  return result;
};

export const deleteManualPaymentService = async (id: string) => {
  const isExist = await ManualPayment.findById(id);
  if (!isExist)
    throw new AppError(httpStatus.NOT_FOUND, 'ManualPayment not found !');

  await ManualPayment.findByIdAndDelete(id);
  return true;
};
