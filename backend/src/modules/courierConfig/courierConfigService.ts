import httpStatus from 'http-status';
import AppError from '../../errors/AppError';
import { ICourierConfig } from './courierConfigInterface';
import { CourierConfig } from './courierConfigModel';

export const addCourierConfigService = async (data: ICourierConfig) => {
  const isExist = await CourierConfig.findOne();
  if (isExist) {
    throw new AppError(httpStatus.CONFLICT, 'CourierConfig already exist !');
  }

  const result = await CourierConfig.create(data);
  return result;
};

export const getCourierConfigService = async () => {
  const result = await CourierConfig.findOne();
  return result;
};

export const updateCourierConfigService = async (
  data: ICourierConfig,
  id: string,
) => {
  const isExist = await CourierConfig.findById(id);
  if (!isExist) {
    throw new AppError(httpStatus.NOT_FOUND, 'CourierConfig not found !');
  }

  const result = await CourierConfig.findByIdAndUpdate(id, data, {
    new: true,
  });
  return result;
};
