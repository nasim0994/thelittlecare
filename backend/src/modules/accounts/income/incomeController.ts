import httpStatus from 'http-status';
import {
  createIncomeService,
  deleteIncomeService,
  getAllIncomeService,
  getByIdIncomeService,
  updateIncomeService,
} from './incomeService';
import { catchAsync } from '../../../utils/catchAsync';
import AppError from '../../../errors/AppError';

export const createIncomeController = catchAsync(async (req, res) => {
  const result = await createIncomeService(req.body);

  res.status(200).json({
    success: true,
    message: 'Income add successfully',
    data: result,
  });
});

export const getAllIncomeController = catchAsync(async (req, res) => {
  const { meta, data, totalAmount } = await getAllIncomeService(req.query);

  res.status(200).json({
    success: true,
    message: 'Income get successfully',
    meta,
    totalAmount,
    data,
  });
});

export const getByIdIncomeController = catchAsync(async (req, res) => {
  const result = await getByIdIncomeService(req.params.id);
  if (!result) throw new AppError(httpStatus.NOT_FOUND, 'Income not found');

  res.status(200).json({
    success: true,
    message: 'Income get successfully',
    data: result,
  });
});

export const updateIncomeController = catchAsync(async (req, res) => {
  const result = await updateIncomeService(req.params.id, req.body);

  res.status(200).json({
    success: true,
    message: 'Income update successfully',
    data: result,
  });
});

export const deleteIncomeController = catchAsync(async (req, res) => {
  const { id } = req.params;
  await deleteIncomeService(id);

  res.status(200).json({
    success: true,
    message: 'Income deleted successfully',
  });
});
