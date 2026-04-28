import httpStatus from 'http-status';
import {
  createExpenseService,
  deleteExpenseService,
  getAllExpenseService,
  getExpenseByIdService,
  updateExpenseService,
} from './expenseService';
import { catchAsync } from '../../../../utils/catchAsync';
import AppError from '../../../../errors/AppError';

export const createExpenseController = catchAsync(async (req, res) => {
  const result = await createExpenseService(req.body);

  res.status(200).json({
    success: true,
    message: 'Expense  add successfully',
    data: result,
  });
});

export const getAllExpenseController = catchAsync(async (req, res) => {
  const { meta, data, totalAmount } = await getAllExpenseService(req.query);

  res.status(200).json({
    success: true,
    message: 'Expense  get successfully',
    meta,
    totalAmount,
    data,
  });
});

export const getExpenseByIdController = catchAsync(async (req, res) => {
  const result = await getExpenseByIdService(req.params.id);
  if (!result) throw new AppError(httpStatus.NOT_FOUND, 'Expense not found');

  res.status(200).json({
    success: true,
    message: 'Expense  get successfully',
    data: result,
  });
});

export const updateExpenseController = catchAsync(async (req, res) => {
  const result = await updateExpenseService(req.params.id, req.body);

  res.status(200).json({
    success: true,
    message: 'Expense  update successfully',
    data: result,
  });
});

export const deleteExpenseController = catchAsync(async (req, res) => {
  const { id } = req.params;
  await deleteExpenseService(id);

  res.status(200).json({
    success: true,
    message: 'Expense  deleted successfully',
  });
});
