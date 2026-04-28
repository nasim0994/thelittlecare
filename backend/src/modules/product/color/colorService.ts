import httpStatus from 'http-status';
import AppError from '../../../errors/AppError';
import { IColor } from './colorInterface';
import { Color } from './colorModel';
import QueryBuilder from '../../../builders/QueryBuilder';

export const addColorService = async (data: IColor) => {
  const result = await Color.create(data);
  return result;
};

export const getAllColorService = async (query: Record<string, unknown>) => {
  const ColorQuery = new QueryBuilder(Color.find(), query)
    .search(['name', 'code'])
    .filter()
    .sort()
    .paginate()
    .fields();

  const meta = await ColorQuery.countTotal();
  const data = await ColorQuery.modelQuery;

  return {
    meta,
    data,
  };
};

export const getSingleColorService = async (id: string) => {
  const result = await Color.findById(id);
  return result;
};

export const updateColorService = async (id: string, data: IColor) => {
  const isExist = await Color.findById(id);
  if (!isExist) throw new AppError(httpStatus.NOT_FOUND, 'Color not found !');

  const result = await Color.findByIdAndUpdate(id, data, { new: true });
  return result;
};

export const deleteColorService = async (id: string) => {
  const isExist = await Color.findById(id);
  if (!isExist) throw new AppError(httpStatus.NOT_FOUND, 'Color not found !');

  await Color.findByIdAndDelete(id);
  return true;
};
