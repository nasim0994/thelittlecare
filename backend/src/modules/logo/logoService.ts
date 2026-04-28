import { ILogo } from './logoInterface';
import { Logo } from './logoModel';
import httpStatus from 'http-status';
import AppError from '../../errors/AppError';
import { deleteFile } from '../../utils/deleteFile';

export const addLogoService = async (data: ILogo) => {
  const isExist = await Logo.findOne();
  if (isExist) {
    deleteFile(`./uploads/${data.logo}`);
    throw new AppError(httpStatus.CONFLICT, 'Logo already exist !');
  }

  const result = await Logo.create(data);
  return result;
};

export const getLogoService = async () => {
  const result = await Logo.findOne();
  return result;
};

export const updateLogoService = async (data: ILogo, id: string) => {
  const isExist = await Logo.findById(id);
  if (!isExist) {
    deleteFile(`./uploads/${data.logo}`);
    throw new AppError(httpStatus.NOT_FOUND, 'Logo not found !');
  }

  const result = await Logo.findByIdAndUpdate(id, data, { new: true });

  if (result?.logo && data?.logo && isExist?.logo) {
    deleteFile(`./uploads/${isExist?.logo}`);
  }

  if (result?.logoLight && data?.logoLight && isExist?.logoLight) {
    deleteFile(`./uploads/${isExist?.logoLight}`);
  }

  return result;
};
