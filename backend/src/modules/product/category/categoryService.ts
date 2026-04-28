import httpStatus from 'http-status';
import AppError from '../../../errors/AppError';
import { deleteFile } from '../../../utils/deleteFile';
import { ICategory } from './categoryInterface';
import { Category } from './categoryModel';
import { SubCategory } from '../subCategory/subCategoryModel';
import { SubSubCategory } from '../subSubCategory/subSubCategoryModel';
import QueryBuilder from '../../../builders/QueryBuilder';

export const addCategoryService = async (data: ICategory) => {
  const result = await Category.create(data);
  return result;
};

export const getAllCategoryService = async (query: Record<string, unknown>) => {
  const result = new QueryBuilder(Category.find(), query)
    .search(['name', 'slug'])
    .filter()
    .sort()
    .paginate()
    .fields();

  const meta = await result.countTotal();
  const data = await result.modelQuery;

  return {
    meta,
    data,
  };
};

export const getAllCategoryWithChildService = async () => {
  const categories = await Category.find().lean();
  const subCategories = await SubCategory.find().lean();
  const subSubCategories = await SubSubCategory.find().lean();

  // 2. Build the nested structure
  const result = categories?.map((cat) => {
    const children = subCategories
      .filter((sub) => sub.category.toString() === cat._id.toString())
      .map((sub) => {
        const subChildren = subSubCategories
          .filter((ssc) => ssc.subCategory.toString() === sub._id.toString())
          .map((ssc) => ({
            id: ssc._id,
            name: ssc.name,
            slug: ssc.slug,
          }));

        return {
          id: sub._id,
          name: sub.name,
          slug: sub.slug,
          ...(subChildren.length > 0 && { children: subChildren }),
        };
      });

    return {
      _id: cat._id,
      name: cat.name,
      slug: cat.slug,
      icon: cat.icon,
      ...(children.length > 0 && { children }),
    };
  });
  return result;
};

export const getSingleCategoryService = async (id: string) => {
  const result = await Category.findById(id);
  return result;
};

export const updateCategoryService = async (id: string, data: ICategory) => {
  const isExist = await Category.findById(id);

  if (!isExist) {
    if (data?.image) deleteFile(`./uploads/${data?.image}`);
    if (data?.icon) deleteFile(`./uploads/${data?.icon}`);
    throw new AppError(httpStatus.NOT_FOUND, 'Category not found !');
  }

  const result = await Category.findByIdAndUpdate(id, data, { new: true });

  if (result && data?.image) deleteFile(`./uploads/${isExist?.image}`);
  if (result && data?.icon) deleteFile(`./uploads/${isExist?.icon}`);

  return result;
};

export const deleteCategoryService = async (id: string) => {
  const isExist = await Category.findById(id);
  if (!isExist) {
    throw new AppError(httpStatus.NOT_FOUND, 'Category not found !');
  }

  const result = await Category.findByIdAndDelete(id);
  if (result && isExist?.image) deleteFile(`./uploads/${isExist?.image}`);
  if (result && isExist?.icon) deleteFile(`./uploads/${isExist?.icon}`);
  return true;
};

export const updateCategoryFeatureService = async (id: string) => {
  const isExist = await Category.findById(id);
  if (!isExist) throw new AppError(httpStatus.NOT_FOUND, 'Category not found');

  const result = await Category.findByIdAndUpdate(id, {
    isFeatured: !isExist.isFeatured,
  });
  return result;
};
