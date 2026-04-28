import httpStatus from 'http-status';
import {
  createAssetService,
  deleteAssetService,
  getAllAssetService,
  getServiceByIdService,
  updateAssetService,
} from './assetService';
import { catchAsync } from '../../../../utils/catchAsync';
import AppError from '../../../../errors/AppError';

export const createAssetController = catchAsync(async (req, res) => {
  const result = await createAssetService(req.body);

  res.status(200).json({
    success: true,
    message: 'Asset  add successfully',
    data: result,
  });
});

export const getAllAssetController = catchAsync(async (req, res) => {
  const { meta, data, totalAmount } = await getAllAssetService(req.query);

  res.status(200).json({
    success: true,
    message: 'Asset  get successfully',
    meta,
    totalAmount,
    data,
  });
});

export const getServiceByIdController = catchAsync(async (req, res) => {
  const result = await getServiceByIdService(req.params.id);
  if (!result) throw new AppError(httpStatus.NOT_FOUND, 'Service not found');

  res.status(200).json({
    success: true,
    message: 'Asset  get successfully',
    data: result,
  });
});

export const updateAssetController = catchAsync(async (req, res) => {
  const result = await updateAssetService(req.params.id, req.body);

  res.status(200).json({
    success: true,
    message: 'Asset  update successfully',
    data: result,
  });
});

export const deleteAssetController = catchAsync(async (req, res) => {
  const { id } = req.params;
  await deleteAssetService(id);

  res.status(200).json({
    success: true,
    message: 'Asset  deleted successfully',
  });
});
