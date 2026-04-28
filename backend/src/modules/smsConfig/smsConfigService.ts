import AppError from '../../errors/AppError';
import httpStatus from 'http-status';
import { ISMSConfig } from './smsConfigInterface';
import { SMSConfig } from './smsConfigModel';

export const createSMSConfigService = async (data: ISMSConfig) => {
  const isExist = await SMSConfig.findOne();
  if (isExist)
    throw new AppError(httpStatus.BAD_REQUEST, 'SMSConfig already exists!');

  const result = await SMSConfig.create(data);
  return result;
};

export const getSMSConfigService = async () => {
  const result = await SMSConfig.findOne();
  if (!result) throw new AppError(httpStatus.NOT_FOUND, 'SMSConfig not found!');
  return result;
};

export const updateSMSConfigService = async (id: string, data: ISMSConfig) => {
  const isExist = await SMSConfig.findById(id);
  if (!isExist)
    throw new AppError(httpStatus.NOT_FOUND, 'SMSConfig not found!');

  const result = await SMSConfig.findByIdAndUpdate(id, data, { new: true });
  return result;
};
