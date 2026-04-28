import httpStatus from 'http-status';
import AppError from '../../errors/AppError';
import { deleteFile } from '../../utils/deleteFile';
import { IFeature } from './featureInterface';
import { Feature } from './featureModel';

export const addFeatureService = async (data: IFeature) => {
  const result = await Feature.create(data);
  return result;
};

export const getAllFeatureService = async () => {
  const result = await Feature.find();
  return result;
};

export const getSingleFeatureService = async (id: string) => {
  const result = await Feature.findById(id);
  return result;
};

export const updateFeatureService = async (id: string, data: IFeature) => {
  const isExist = await Feature.findById(id);

  if (!isExist) {
    deleteFile(`./uploads/${data?.image}`);
    throw new AppError(httpStatus.NOT_FOUND, 'Feature not found !');
  }

  const result = await Feature.findByIdAndUpdate(id, data);

  if (result && data?.image) deleteFile(`./uploads/${isExist?.image}`);

  return result;
};

export const deleteFeatureService = async (id: string) => {
  const isExist = await Feature.findById(id);
  if (!isExist) {
    throw new AppError(httpStatus.NOT_FOUND, 'Feature not found !');
  }

  const result = await Feature.findByIdAndDelete(id);
  if (result) deleteFile(`./uploads/${isExist?.image}`);
  return true;
};
