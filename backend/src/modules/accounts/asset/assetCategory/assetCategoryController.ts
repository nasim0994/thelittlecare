import httpStatus from 'http-status';
import {
  createAssetCategoryService,
  deleteAssetCategoryService,
  getAllAssetCategoryService,
  getServiceByIdService,
  updateAssetCategoryService,
} from './assetCategoryService';
import { catchAsync } from '../../../../utils/catchAsync';
import AppError from '../../../../errors/AppError';

export const createAssetCategoryController = catchAsync(async (req, res) => {
  const result = await createAssetCategoryService(req.body);

  res.status(200).json({
    success: true,
    message: 'Asset Category add successfully',
    data: result,
  });
});

export const getAllAssetCategoryController = catchAsync(async (req, res) => {
  const result = await getAllAssetCategoryService();

  res.status(200).json({
    success: true,
    message: 'Asset Category get successfully',
    data: result,
  });
});

export const getServiceByIdController = catchAsync(async (req, res) => {
  const result = await getServiceByIdService(req.params.id);
  if (!result) throw new AppError(httpStatus.NOT_FOUND, 'Service not found');

  res.status(200).json({
    success: true,
    message: 'Asset Category get successfully',
    data: result,
  });
});

export const updateAssetCategoryController = catchAsync(async (req, res) => {
  const result = await updateAssetCategoryService(req.params.id, req.body);

  res.status(200).json({
    success: true,
    message: 'Asset Category update successfully',
    data: result,
  });
});

export const deleteAssetCategoryController = catchAsync(async (req, res) => {
  const { id } = req.params;
  await deleteAssetCategoryService(id);

  res.status(200).json({
    success: true,
    message: 'Asset Category deleted successfully',
  });
});
