import httpStatus from 'http-status';
import AppError from '../../errors/AppError';
import { deleteFile } from '../../utils/deleteFile';
import { HowItWork } from './howItWorkModel';
import { IHowItWork } from './howItWorkInterface';

export const addHowItWorkService = async (data: IHowItWork) => {
  const result = await HowItWork.create(data);
  return result;
};

export const getAllHowItWorkService = async () => {
  const result = await HowItWork.find({});
  return result;
};

export const getSingleHowItWorkService = async (id: string) => {
  const result = await HowItWork.findById(id);
  return result;
};

export const updateHowItWorkService = async (id: string, data: IHowItWork) => {
  const isExist = await HowItWork.findById(id);
  if (!isExist) {
    deleteFile(`./uploads/${data?.image}`);
    throw new AppError(httpStatus.NOT_FOUND, 'HowItWork not found !');
  }

  const result = await HowItWork.findByIdAndUpdate(id, data, { new: true });
  if (result && data?.image) deleteFile(`./uploads/${isExist?.image}`);
  return result;
};

export const deleteHowItWorkService = async (id: string) => {
  const isExist = await HowItWork.findById(id);
  if (!isExist) {
    throw new AppError(httpStatus.NOT_FOUND, 'HowItWork not found !');
  }

  await HowItWork.findByIdAndDelete(id);
  deleteFile(`./uploads/${isExist?.image}`);
  return true;
};
