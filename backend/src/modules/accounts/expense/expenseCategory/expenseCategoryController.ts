import httpStatus from 'http-status';
import {
  createExpenseCategoryService,
  deleteExpenseCategoryService,
  getAllExpenseCategoryService,
  getServiceByIdService,
  updateExpenseCategoryService,
} from './expenseCategoryService';
import { catchAsync } from '../../../../utils/catchAsync';
import AppError from '../../../../errors/AppError';

export const createExpenseCategoryController = catchAsync(async (req, res) => {
  const result = await createExpenseCategoryService(req.body);

  res.status(200).json({
    success: true,
    message: 'Expense Category add successfully',
    data: result,
  });
});

export const getAllExpenseCategoryController = catchAsync(async (req, res) => {
  const result = await getAllExpenseCategoryService();

  res.status(200).json({
    success: true,
    message: 'Expense Category get successfully',
    data: result,
  });
});

export const getServiceByIdController = catchAsync(async (req, res) => {
  const result = await getServiceByIdService(req.params.id);
  if (!result)
    throw new AppError(httpStatus.NOT_FOUND, 'Expense Category not found');

  res.status(200).json({
    success: true,
    message: 'Expense Category get successfully',
    data: result,
  });
});

export const updateExpenseCategoryController = catchAsync(async (req, res) => {
  const result = await updateExpenseCategoryService(req.params.id, req.body);

  res.status(200).json({
    success: true,
    message: 'Expense Category update successfully',
    data: result,
  });
});

export const deleteExpenseCategoryController = catchAsync(async (req, res) => {
  const { id } = req.params;
  await deleteExpenseCategoryService(id);

  res.status(200).json({
    success: true,
    message: 'Expense Category deleted successfully',
  });
});
