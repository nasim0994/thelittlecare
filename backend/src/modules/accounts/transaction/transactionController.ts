import httpStatus from 'http-status';
import {
  addTransactionService,
  deleteTransactionService,
  getAllTransactionService,
  getSingleTransactionService,
  updateTransactionService,
} from './transactionService';
import { catchAsync } from '../../../utils/catchAsync';

export const addTransactionController = catchAsync(async (req, res) => {
  const data = req.body;
  const result = await addTransactionService(data);

  res.status(200).json({
    success: true,
    message: 'Transaction created successfully',
    data: result,
  });
});

export const getAllTransactionController = catchAsync(async (req, res) => {
  const { meta, data } = await getAllTransactionService(req.query);

  res.status(200).json({
    success: true,
    statusCode: httpStatus.OK,
    message: 'Transactions get successfully!',
    meta,
    data,
  });
});

export const getSingleTransactionController = catchAsync(async (req, res) => {
  const id = req.params.id;
  const result = await getSingleTransactionService(id);

  res.status(200).json({
    success: true,
    statusCode: httpStatus.OK,
    message: 'Transaction get successfully',
    data: result,
  });
});

export const updateTransactionController = catchAsync(async (req, res) => {
  const data = req.body;
  const id = req.params.id;
  const result = await updateTransactionService(id, data);

  res.status(200).json({
    success: true,
    statusCode: httpStatus.OK,
    message: 'Transaction updated successfully',
    data: result,
  });
});

export const deleteTransactionController = catchAsync(async (req, res) => {
  const id = req.params.id;
  await deleteTransactionService(id);

  res.status(200).json({
    success: true,
    statusCode: httpStatus.OK,
    message: 'Transaction deleted successfully',
  });
});
