import httpStatus from 'http-status';
import AppError from '../../errors/AppError';
import { IShippingConfig } from './shippingConfigInterface';
import { ShippingConfig } from './shippingConfigModel';

export const addShippingConfigService = async (data: IShippingConfig) => {
  const result = await ShippingConfig.create(data);
  return result;
};

export const getAllShippingConfigService = async () => {
  const result = await ShippingConfig.find({});
  return result;
};

export const getSingleShippingConfigService = async (id: string) => {
  const result = await ShippingConfig.findById(id);
  return result;
};

export const updateShippingConfigService = async (
  id: string,
  data: IShippingConfig,
) => {
  const isExist = await ShippingConfig.findById(id);
  if (!isExist)
    throw new AppError(httpStatus.NOT_FOUND, 'ShippingConfig not found !');

  const result = await ShippingConfig.findByIdAndUpdate(id, data, {
    new: true,
  });
  return result;
};

export const deleteShippingConfigService = async (id: string) => {
  const isExist = await ShippingConfig.findById(id);
  if (!isExist)
    throw new AppError(httpStatus.NOT_FOUND, 'ShippingConfig not found !');

  await ShippingConfig.findByIdAndDelete(id);
  return true;
};
