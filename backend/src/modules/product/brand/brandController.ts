import httpStatus from 'http-status';
import { catchAsync } from '../../../utils/catchAsync';
import AppError from '../../../errors/AppError';
import { deleteFile } from '../../../utils/deleteFile';
import {
  addBrandService,
  deleteBrandService,
  getAllBrandService,
  getSingleBrandService,
  updateBrandService,
} from './brandService';
import { makeSlug } from '../../../utils/makeSlug';

export const addBrandController = catchAsync(async (req, res, next) => {
  const image: string | undefined = req?.file?.filename;
  if (!image) throw new AppError(httpStatus.NOT_FOUND, 'Image is required !');

  const data = {
    ...req.body,
    image: `/brand/${image}`,
    slug: makeSlug(req.body.name),
  };

  try {
    const result = await addBrandService(data);

    res.status(200).json({
      success: true,
      message: 'Brand add successfully',
      data: result,
    });
  } catch (error) {
    if (image) deleteFile(`./uploads/brand/${image}`);
    next(error);
  }
});

export const getAllBrandController = catchAsync(async (req, res) => {
  const result = await getAllBrandService();

  res.status(200).json({
    success: true,
    message: 'Brands get successfully',
    data: result,
  });
});

export const getSingleBrandController = catchAsync(async (req, res) => {
  const { id } = req.params;
  const result = await getSingleBrandService(id);

  res.status(200).json({
    success: true,
    message: 'Brand get successfully',
    data: result,
  });
});

export const updateBrandController = catchAsync(async (req, res, next) => {
  const image: string | undefined = req?.file?.filename;
  const id = req.params.id;

  const data = {
    ...req.body,
    image: image ? `/brand/${image}` : undefined,
    slug: makeSlug(req.body.name),
  };

  try {
    const result = await updateBrandService(id, data);

    res.status(200).json({
      success: true,
      message: 'Brand update successfully',
      data: result,
    });
  } catch (error) {
    if (image) deleteFile(`./uploads/brand/${image}`);
    next(error);
  }
});

export const deleteBrandController = catchAsync(async (req, res) => {
  const { id } = req.params;
  await deleteBrandService(id);

  res.status(200).json({
    success: true,
    message: 'Brand delete successfully',
  });
});
