import httpStatus from 'http-status';
import AppError from '../../errors/AppError';
import { IAbout } from './aboutInterface';
import { About } from './aboutModel';

export const addAboutService = async (data: IAbout) => {
  const isExist = await About.findOne();
  if (isExist) {
    throw new AppError(httpStatus.CONFLICT, 'About already exist !');
  }

  const result = await About.create(data);
  return result;
};

export const getAboutService = async () => {
  const result = await About.findOne();
  return result;
};

export const updateAboutService = async (data: IAbout, id: string) => {
  const isExist = await About.findById(id);
  if (!isExist) {
    throw new AppError(httpStatus.NOT_FOUND, 'About not found !');
  }

  const result = await About.findByIdAndUpdate(id, data, { new: true });
  return result;
};
