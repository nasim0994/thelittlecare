import AppError from '../../errors/AppError';
import httpStatus from 'http-status';
import { ISMTPConfig } from './smtpConfigInterface';
import { SMTPConfig } from './smtpConfigModel';

export const createSMTPConfigService = async (data: ISMTPConfig) => {
  const isExist = await SMTPConfig.findOne();
  if (isExist)
    throw new AppError(httpStatus.BAD_REQUEST, 'SMTPConfig already exists!');

  const result = await SMTPConfig.create(data);
  return result;
};

export const getSMTPConfigService = async () => {
  const result = await SMTPConfig.findOne();
  if (!result)
    throw new AppError(httpStatus.NOT_FOUND, 'SMTPConfig not found!');
  return result;
};

export const updateSMTPConfigService = async (
  id: string,
  data: ISMTPConfig,
) => {
  const isExist = await SMTPConfig.findById(id);
  if (!isExist)
    throw new AppError(httpStatus.NOT_FOUND, 'SMTPConfig not found!');

  const result = await SMTPConfig.findByIdAndUpdate(id, data, { new: true });
  return result;
};
