import httpStatus from 'http-status';
import AppError from '../../../errors/AppError';
import { ISubSubCategory } from './subSubCategoryInterface';
import { SubSubCategory } from './subSubCategoryModel';
import { makeSlug } from '../../../utils/makeSlug';

export const addSubSubCategoryService = async (data: ISubSubCategory) => {
  const result = await SubSubCategory.create({
    ...data,
    slug: makeSlug(data.name),
  });
  return result;
};

export const getAllSubSubCategoryService = async () => {
  const result = await SubSubCategory.find({}).populate('category subCategory');
  return result;
};

export const getSingleSubSubCategoryService = async (id: string) => {
  const result = await SubSubCategory.findById(id).populate(
    'category subCategory',
  );
  return result;
};

export const updateSubSubCategoryService = async (
  id: string,
  data: ISubSubCategory,
) => {
  const isExist = await SubSubCategory.findById(id);
  if (!isExist)
    throw new AppError(httpStatus.NOT_FOUND, 'SubSubCategory not found !');

  const result = await SubSubCategory.findByIdAndUpdate(
    id,
    { ...data, slug: makeSlug(data.name) },
    {
      new: true,
    },
  );
  return result;
};

export const deleteSubSubCategoryService = async (id: string) => {
  const isExist = await SubSubCategory.findById(id);
  if (!isExist)
    throw new AppError(httpStatus.NOT_FOUND, 'SubSubCategory not found !');

  await SubSubCategory.findByIdAndDelete(id);
  return true;
};
