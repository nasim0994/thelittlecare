import httpStatus from 'http-status';
import {
  createFundService,
  deleteFundService,
  getAllFundService,
  getByIdFundService,
  updateFundService,
} from './fundService';
import { catchAsync } from '../../../utils/catchAsync';
import AppError from '../../../errors/AppError';

export const createFundController = catchAsync(async (req, res) => {
  const result = await createFundService(req.body);

  res.status(200).json({
    success: true,
    message: 'Fund add successfully',
    data: result,
  });
});

export const getAllFundController = catchAsync(async (req, res) => {
  const { meta, data, totalAmount } = await getAllFundService(req.query);

  res.status(200).json({
    success: true,
    message: 'Fund get successfully',
    meta,
    totalAmount,
    data,
  });
});

export const getByIdFundController = catchAsync(async (req, res) => {
  const result = await getByIdFundService(req.params.id);
  if (!result) throw new AppError(httpStatus.NOT_FOUND, 'Fund not found');

  res.status(200).json({
    success: true,
    message: 'Fund get successfully',
    data: result,
  });
});

export const updateFundController = catchAsync(async (req, res) => {
  const result = await updateFundService(req.params.id, req.body);

  res.status(200).json({
    success: true,
    message: 'Fund update successfully',
    data: result,
  });
});

export const deleteFundController = catchAsync(async (req, res) => {
  const { id } = req.params;
  await deleteFundService(id);

  res.status(200).json({
    success: true,
    message: 'Fund deleted successfully',
  });
});
