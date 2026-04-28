import httpStatus from 'http-status';
import {
  createInvestmentService,
  deleteInvestmentService,
  getAllInvestmentService,
  getByIdInvestmentService,
  updateInvestmentService,
} from './investmentService';
import { catchAsync } from '../../../utils/catchAsync';
import AppError from '../../../errors/AppError';

export const createInvestmentController = catchAsync(async (req, res) => {
  const result = await createInvestmentService(req.body);

  res.status(200).json({
    success: true,
    message: 'Investment add successfully',
    data: result,
  });
});

export const getAllInvestmentController = catchAsync(async (req, res) => {
  const { meta, data, totalAmount } = await getAllInvestmentService(req.query);

  res.status(200).json({
    success: true,
    message: 'Investment get successfully',
    meta,
    totalAmount,
    data,
  });
});

export const getByIdInvestmentController = catchAsync(async (req, res) => {
  const result = await getByIdInvestmentService(req.params.id);
  if (!result) throw new AppError(httpStatus.NOT_FOUND, 'Investment not found');

  res.status(200).json({
    success: true,
    message: 'Investment get successfully',
    data: result,
  });
});

export const updateInvestmentController = catchAsync(async (req, res) => {
  const result = await updateInvestmentService(req.params.id, req.body);

  res.status(200).json({
    success: true,
    message: 'Investment update successfully',
    data: result,
  });
});

export const deleteInvestmentController = catchAsync(async (req, res) => {
  const { id } = req.params;
  await deleteInvestmentService(id);

  res.status(200).json({
    success: true,
    message: 'Investment deleted successfully',
  });
});
