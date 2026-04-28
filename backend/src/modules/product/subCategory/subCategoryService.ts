import httpStatus from 'http-status';
import AppError from '../../../errors/AppError';
import { ISubCategory } from './subCategoryInterface';
import { SubCategory } from './subCategoryModel';
import { makeSlug } from '../../../utils/makeSlug';
import QueryBuilder from '../../../builders/QueryBuilder';

export const addSubCategoryService = async (data: ISubCategory) => {
  const result = await SubCategory.create({
    ...data,
    slug: makeSlug(data.name),
  });
  return result;
};

export const getAllSubCategoryService = async (
  query: Record<string, unknown>,
) => {
  const Query = new QueryBuilder(SubCategory.find().populate('category'), query)
    .search(['name'])
    .filter()
    .sort()
    .paginate()
    .fields();

  const meta = await Query.countTotal();
  const data = await Query.modelQuery;

  return {
    meta,
    data,
  };
};

export const getSingleSubCategoryService = async (id: string) => {
  const result = await SubCategory.findById(id).populate('category');
  return result;
};

export const updateSubCategoryService = async (
  id: string,
  data: ISubCategory,
) => {
  const isExist = await SubCategory.findById(id);
  if (!isExist)
    throw new AppError(httpStatus.NOT_FOUND, 'SubCategory not found !');

  const result = await SubCategory.findByIdAndUpdate(
    id,
    { ...data, slug: makeSlug(data.name) },
    { new: true },
  );
  return result;
};

export const deleteSubCategoryService = async (id: string) => {
  const isExist = await SubCategory.findById(id);
  if (!isExist)
    throw new AppError(httpStatus.NOT_FOUND, 'SubCategory not found !');

  await SubCategory.findByIdAndDelete(id);
  return true;
};
