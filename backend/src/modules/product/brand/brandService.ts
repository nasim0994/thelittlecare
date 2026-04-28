import httpStatus from 'http-status';
import AppError from '../../../errors/AppError';
import { deleteFile } from '../../../utils/deleteFile';
import { IBrand } from './brandInterface';
import { Brand } from './brandModel';

export const addBrandService = async (data: IBrand) => {
  const result = await Brand.create(data);
  return result;
};

export const getAllBrandService = async () => {
  const result = await Brand.find({});
  return result;
};

export const getSingleBrandService = async (id: string) => {
  const result = await Brand.findById(id);
  return result;
};

export const updateBrandService = async (id: string, data: IBrand) => {
  const isExist = await Brand.findById(id);
  if (!isExist) {
    deleteFile(`./uploads/${data?.image}`);
    throw new AppError(httpStatus.NOT_FOUND, 'Brand not found !');
  }

  const result = await Brand.findByIdAndUpdate(id, data, { new: true });
  if (result && data?.image) deleteFile(`./uploads/${isExist?.image}`);

  return result;
};

export const deleteBrandService = async (id: string) => {
  const isExist = await Brand.findById(id);
  if (!isExist) throw new AppError(httpStatus.NOT_FOUND, 'Brand not found !');

  await Brand.findByIdAndDelete(id);
  deleteFile(`./uploads/${isExist?.image}`);
  return true;
};
