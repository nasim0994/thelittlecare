import httpStatus from 'http-status';
import type { Express } from 'express';
import { catchAsync } from '../../../utils/catchAsync';
import AppError from '../../../errors/AppError';
import { deleteFile } from '../../../utils/deleteFile';
import {
  addCategoryService,
  deleteCategoryService,
  getAllCategoryService,
  getAllCategoryWithChildService,
  getSingleCategoryService,
  updateCategoryFeatureService,
  updateCategoryService,
} from './categoryService';
import { makeSlug } from '../../../utils/makeSlug';

export const addCategoryController = catchAsync(async (req, res, next) => {
  const files = req.files as { [fieldname: string]: Express.Multer.File[] };

  const icon = files.icon[0].filename;
  const image = files.image ? files.image[0].filename : undefined;

  if (req.body?.isFeatured && !image) {
    if (icon) deleteFile(`./uploads/category/${icon}`);
    throw new AppError(httpStatus.NOT_FOUND, 'Image is required!');
  }

  const data = {
    ...req.body,
    icon: `/category/${icon}`,
    image: image ? `/category/${image}` : undefined,
    slug: makeSlug(req.body.name),
  };

  try {
    const result = await addCategoryService(data);

    res.status(200).json({
      success: true,
      message: 'Category add successfully',
      data: result,
    });
  } catch (error) {
    if (image) deleteFile(`./uploads/category/${image}`);
    if (icon) deleteFile(`./uploads/category/${icon}`);
    next(error);
  }
});

export const getAllCategoryController = catchAsync(async (req, res) => {
  const { meta, data } = await getAllCategoryService(req.query);

  res.status(200).json({
    success: true,
    message: 'Categories get successfully',
    meta,
    data,
  });
});

export const getAllCategoryWithChildController = catchAsync(
  async (req, res) => {
    const result = await getAllCategoryWithChildService();

    res.status(200).json({
      success: true,
      message: 'Categories get successfully',
      data: result,
    });
  },
);

export const getSingleCategoryController = catchAsync(async (req, res) => {
  const { id } = req.params;
  const result = await getSingleCategoryService(id);

  res.status(200).json({
    success: true,
    message: 'Category get successfully',
    data: result,
  });
});

export const updateCategoryController = catchAsync(async (req, res, next) => {
  const files = req.files as { [fieldname: string]: Express.Multer.File[] };

  const icon = files.icon ? files.icon[0].filename : undefined;
  const image = files.image ? files.image[0].filename : undefined;
  const id = req.params.id;

  try {
    const data = {
      ...req.body,
      icon: icon ? `/category/${icon}` : undefined,
      image: image ? `/category/${image}` : undefined,
      slug: makeSlug(req.body.name),
    };

    const result = await updateCategoryService(id, data);

    res.status(200).json({
      success: true,
      message: 'Category update successfully',
      data: result,
    });
  } catch (error) {
    if (image) deleteFile(`./uploads/category/${image}`);
    if (icon) deleteFile(`./uploads/category/${icon}`);
    next(error);
  }
});

export const deleteCategoryController = catchAsync(async (req, res) => {
  const { id } = req.params;
  await deleteCategoryService(id);

  res.status(200).json({
    success: true,
    message: 'Category delete successfully',
  });
});

export const updateCategoryFeatureController = catchAsync(async (req, res) => {
  const result = await updateCategoryFeatureService(req.params.id);

  res.status(200).json({
    success: true,
    message: 'Category feature update successfully',
    data: result,
  });
});
