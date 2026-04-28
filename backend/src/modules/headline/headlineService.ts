import httpStatus from 'http-status';
import AppError from '../../errors/AppError';
import { IHeadline } from './headlineInterface';
import { Headline } from './headlineModel';

export const addHeadlineService = async (data: IHeadline) => {
  const result = await Headline.create(data);
  return result;
};

export const getAllHeadlineService = async () => {
  const result = await Headline.find({});
  return result;
};

export const getSingleHeadlineService = async (id: string) => {
  const result = await Headline.findById(id);
  return result;
};

export const updateHeadlineService = async (id: string, data: IHeadline) => {
  const isExist = await Headline.findById(id);
  if (!isExist)
    throw new AppError(httpStatus.NOT_FOUND, 'Headline not found !');

  const result = await Headline.findByIdAndUpdate(id, data, { new: true });
  return result;
};

export const deleteHeadlineService = async (id: string) => {
  const isExist = await Headline.findById(id);
  if (!isExist)
    throw new AppError(httpStatus.NOT_FOUND, 'Headline not found !');

  await Headline.findByIdAndDelete(id);
  return true;
};
