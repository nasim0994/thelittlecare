import httpStatus from 'http-status';
import { Product } from './productModel';
import { IProduct } from './productInterface';
import QueryBuilder from '../../../builders/QueryBuilder';
import AppError from '../../../errors/AppError';
import { deleteFile } from '../../../utils/deleteFile';
import { Category } from '../category/categoryModel';
import { Brand } from '../brand/brandModel';
import { SortOrder } from 'mongoose';
import { SubCategory } from '../subCategory/subCategoryModel';
import { SubSubCategory } from '../subSubCategory/subSubCategoryModel';

export const createProductService = async (data: IProduct) => {
  const result = await Product.create(data);
  return result;
};

export const getAllProductService = async (query: Record<string, unknown>) => {
  const ProductQuery = new QueryBuilder(
    Product.find().populate(
      'category subCategory subSubCategory',
      'name icon slug',
    ),
    query,
  )
    .search(['title', 'barcode'])
    .filter()
    .sort()
    .paginate()
    .fields();

  const meta = await ProductQuery.countTotal();
  const data = await ProductQuery.modelQuery;

  return {
    meta,
    data,
  };
};

export const getAllShopProductService = async (
  query: Record<string, unknown>,
) => {
  const {
    category,
    subCategory,
    subSubCategory,
    brand,
    minPrice,
    maxPrice,
    sort,
    page = 1,
    limit = 40,
    search,
  } = query;

  const filter: Record<string, any> = {};

  // ✅ Search by title
  if (search && typeof search === 'string' && search.trim() !== '') {
    const searchRegex = new RegExp(search.trim(), 'i');
    filter.$or = [{ title: searchRegex }];
  }

  if (category) {
    const categoryStr = category as string;

    const categoryArray = Array.isArray(categoryStr)
      ? categoryStr
      : categoryStr.split(',');

    const categoryDocs = await Category.find(
      { slug: { $in: categoryArray } },
      '_id',
    );

    const categoryIds = categoryDocs.map((c) => c._id);
    if (categoryIds.length) filter.category = { $in: categoryIds };
  }

  // ✅ SubCategory filter
  if (subCategory) {
    const subCategoryStr = subCategory as string;
    const subCategoryArray = Array.isArray(subCategoryStr)
      ? subCategoryStr
      : subCategoryStr.split(',');

    const subCategoryDocs = await SubCategory.find(
      { slug: { $in: subCategoryArray } },
      '_id',
    );

    const subCategoryIds = subCategoryDocs.map((s) => s._id);
    if (subCategoryIds.length) filter.subCategory = { $in: subCategoryIds };
  }

  // ✅ SubSubCategory filter
  if (subSubCategory) {
    const subSubCategoryStr = subSubCategory as string;
    const subSubCategoryArray = Array.isArray(subSubCategoryStr)
      ? subSubCategoryStr
      : subSubCategoryStr.split(',');

    const subSubCategoryDocs = await SubSubCategory.find(
      { slug: { $in: subSubCategoryArray } },
      '_id',
    );

    const subSubCategoryIds = subSubCategoryDocs.map((s) => s._id);
    if (subSubCategoryIds.length)
      filter.subSubCategory = { $in: subSubCategoryIds };
  }

  if (brand) {
    const brandStr = brand as string;
    const brandArray = Array.isArray(brandStr) ? brandStr : brandStr.split(',');

    const brandDocs = await Brand.find({ slug: { $in: brandArray } }, '_id');
    const brandIds = brandDocs.map((b) => b._id);
    if (brandIds.length) filter.brand = { $in: brandIds };
  }

  if (minPrice !== undefined || maxPrice !== undefined) {
    filter.price = {};
    if (minPrice !== undefined) filter.price.$gte = Number(minPrice);
    if (maxPrice !== undefined) filter.price.$lte = Number(maxPrice);
  }

  filter.isActive = true;

  let sortOption: { [key: string]: SortOrder } = { createdAt: -1 };
  if (sort) {
    if (sort === 'price') sortOption = { price: 1 };
    else if (sort === '-price') sortOption = { price: -1 };
    else if (sort === 'createdAt') sortOption = { createdAt: 1 };
    else if (sort === '-createdAt') sortOption = { createdAt: -1 };
  }

  const skip = (Number(page) - 1) * Number(limit);

  const products = await Product.find(filter)
    .sort(sortOption)
    .skip(skip)
    .limit(Number(limit));

  const total = await Product.countDocuments(filter);
  const pages = Math.ceil(total / Number(limit));

  return {
    meta: {
      page: Number(page),
      limit: Number(limit),
      total,
      pages,
    },
    data: products,
  };
};

export const getByIdProductService = async (id: string) => {
  const result = await Product.findById(id).populate(
    'category subCategory subSubCategory',
    'name icon slug',
  );
  return result;
};

export const getBySlugProductService = async (slug: string) => {
  const result = await Product.findOne({ slug }).populate(
    'category subCategory subSubCategory',
    'name icon slug',
  );
  return result;
};

export const updateProductService = async (id: string, data: IProduct) => {
  const isExist = await Product.findById(id);
  if (!isExist) throw new AppError(httpStatus.NOT_FOUND, 'Product not found');

  const result = await Product.findByIdAndUpdate(id, data, { new: true });
  return result;
};

export const deleteProductService = async (id: string) => {
  const isExist = await Product.findById(id);
  if (!isExist) throw new AppError(httpStatus.NOT_FOUND, 'Product not found');

  const result = await Product.findByIdAndDelete(id);
  if (result) {
    deleteFile(`./uploads/${isExist?.thumbnail}`);
    if ((isExist?.galleries?.length ?? 0) > 0) {
      isExist?.galleries?.forEach((gallery: string) => {
        deleteFile(`./uploads/${gallery}`);
      });
    }
  }

  return result;
};

export const trueProductIsShowService = async (id: string) => {
  const isExist = await Product.findById(id);
  if (!isExist) throw new AppError(httpStatus.NOT_FOUND, 'Product not found');

  const result = await Product.findByIdAndUpdate(
    id,
    { isShow: true },
    { new: true },
  );
  return result;
};

export const updateProductFeatureService = async (id: string) => {
  const isExist = await Product.findById(id);
  if (!isExist) throw new AppError(httpStatus.NOT_FOUND, 'Product not found');

  const result = await Product.findByIdAndUpdate(id, {
    isFeatured: !isExist.isFeatured,
  });
  return result;
};

export const updateProductActiveService = async (id: string) => {
  const isExist = await Product.findById(id);
  if (!isExist) throw new AppError(httpStatus.NOT_FOUND, 'Product not found');

  const result = await Product.findByIdAndUpdate(id, {
    isActive: !isExist.isActive,
  });
  return result;
};
