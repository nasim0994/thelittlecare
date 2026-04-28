import httpStatus from 'http-status';
import { ITags } from './tagsInterface';
import { Tags } from './tagsModel';
import AppError from '../../../errors/AppError';

export const addTagsService = async (data: ITags) => {
  const result = await Tags.create(data);
  return result;
};

export const getAllTagsService = async () => {
  const result = await Tags.find({});
  return result;
};

export const getSingleTagsService = async (id: string) => {
  const result = await Tags.findById(id);
  return result;
};

export const updateTagsService = async (id: string, data: ITags) => {
  const isExist = await Tags.findById(id);
  if (!isExist) throw new AppError(httpStatus.NOT_FOUND, 'Tags not found !');

  const result = await Tags.findByIdAndUpdate(id, data, { new: true });
  return result;
};

export const deleteTagsService = async (id: string) => {
  const isExist = await Tags.findById(id);
  if (!isExist) throw new AppError(httpStatus.NOT_FOUND, 'Tags not found !');

  await Tags.findByIdAndDelete(id);
  return true;
};
