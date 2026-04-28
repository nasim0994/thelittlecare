import httpStatus from 'http-status';
import AppError from '../../errors/AppError';
import { IFlashSale } from './flashSaleInterface';
import { FlashSale } from './flashSaleModel';

export const addFlashSaleService = async (data: IFlashSale) => {
  const result = await FlashSale.create(data);
  return result;
};

export const getAllFlashSaleService = async () => {
  const result = await FlashSale.find({}).populate('products.product');
  return result;
};

export const getSingleFlashSaleService = async (id: string) => {
  const result = await FlashSale.findById(id).populate('products.product');
  return result;
};

export const updateFlashSaleService = async (id: string, data: IFlashSale) => {
  const isExist = await FlashSale.findById(id);
  if (!isExist)
    throw new AppError(httpStatus.NOT_FOUND, 'FlashSale not found !');

  const result = await FlashSale.findByIdAndUpdate(id, data, { new: true });
  return result;
};

export const toggleFlashSaleService = async (id: string) => {
  const isExist = await FlashSale.findById(id);
  if (!isExist)
    throw new AppError(httpStatus.NOT_FOUND, 'FlashSale not found !');

  const result = await FlashSale.findByIdAndUpdate(
    id,
    { isActive: !isExist.isActive },
    { new: true },
  );
  return result;
};

export const deleteFlashSaleService = async (id: string) => {
  const isExist = await FlashSale.findById(id);
  if (!isExist)
    throw new AppError(httpStatus.NOT_FOUND, 'FlashSale not found !');

  await FlashSale.findByIdAndDelete(id);
  return true;
};
