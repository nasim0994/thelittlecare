import httpStatus from 'http-status';
import AppError from '../../errors/AppError';
import { IPaymentGateway } from './paymentGatewayInterface';
import { PaymentGateway } from './paymentGatewayModel';

export const addPaymentGatewayService = async (data: IPaymentGateway) => {
  const isExist = await PaymentGateway.findOne();
  if (isExist) {
    throw new AppError(httpStatus.CONFLICT, 'PaymentGateway already exist !');
  }

  const result = await PaymentGateway.create(data);
  return result;
};

export const getPaymentGatewayService = async () => {
  const result = await PaymentGateway.findOne();
  return result;
};

export const updatePaymentGatewayService = async (
  data: IPaymentGateway,
  id: string,
) => {
  const isExist = await PaymentGateway.findById(id);
  if (!isExist) {
    throw new AppError(httpStatus.NOT_FOUND, 'PaymentGateway not found !');
  }

  const result = await PaymentGateway.findByIdAndUpdate(id, data, {
    new: true,
  });
  return result;
};
