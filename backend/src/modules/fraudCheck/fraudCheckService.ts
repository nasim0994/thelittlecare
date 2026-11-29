import AppError from '../../errors/AppError';
import httpStatus from 'http-status';
import { IFraudCheck } from './fraudCheckInterface';
import { FraudCheck } from './fraudCheckModel';

export const createFraudCheckService = async (data: IFraudCheck) => {
  const isExist = await FraudCheck.findOne();
  if (isExist)
    throw new AppError(httpStatus.BAD_REQUEST, 'FraudCheck already exists!');

  const result = await FraudCheck.create(data);
  return result;
};

export const getFraudCheckService = async () => {
  const result = await FraudCheck.findOne();
  if (!result)
    throw new AppError(httpStatus.NOT_FOUND, 'Fraud Check Config not found!');
  return result;
};

export const updateFraudCheckService = async (
  id: string,
  data: IFraudCheck,
) => {
  const isExist = await FraudCheck.findById(id);
  if (!isExist)
    throw new AppError(httpStatus.NOT_FOUND, 'Fraud Check Config not found!');

  const result = await FraudCheck.findByIdAndUpdate(id, data, { new: true });
  return result;
};

export const courierCheckByBdCourierService = async (phone: string) => {
  const isExist = await FraudCheck.findOne();
  if (!isExist)
    throw new AppError(httpStatus.NOT_FOUND, 'Fraud Check Config not found!');

  if (!isExist?.apiKey)
    throw new AppError(
      httpStatus.BAD_REQUEST,
      'API key is missing in Fraud Check configuration',
    );

  const response = await fetch('https://api.bdcourier.com/courier-check', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${isExist.apiKey}`,
    },
    body: JSON.stringify({ phone }),
  });

  if (!response.ok) {
    const errorData = await response.json();

    throw new Error(
      errorData?.message || errorData?.error || 'Courier check failed',
    );
  }

  const data = await response.json();
  return data;
};
