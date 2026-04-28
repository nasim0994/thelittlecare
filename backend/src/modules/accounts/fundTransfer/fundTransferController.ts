import httpStatus from 'http-status';
import {
  addFundTransferService,
  deleteFundTransferService,
  getAllFundTransferService,
  getSingleFundTransferService,
  updateFundTransferService,
} from './fundTransferService';
import { catchAsync } from '../../../utils/catchAsync';

export const addFundTransferController = catchAsync(async (req, res) => {
  const data = req.body;
  const result = await addFundTransferService(data);

  res.status(200).json({
    success: true,
    message: 'FundTransfer created successfully',
    data: result,
  });
});

export const getAllFundTransferController = catchAsync(async (req, res) => {
  const { meta, data } = await getAllFundTransferService(req.query);

  res.status(200).json({
    success: true,
    statusCode: httpStatus.OK,
    message: 'FundTransfers get successfully!',
    meta,
    data,
  });
});

export const getSingleFundTransferController = catchAsync(async (req, res) => {
  const id = req.params.id;
  const result = await getSingleFundTransferService(id);

  res.status(200).json({
    success: true,
    statusCode: httpStatus.OK,
    message: 'FundTransfer get successfully',
    data: result,
  });
});

export const updateFundTransferController = catchAsync(async (req, res) => {
  const data = req.body;
  const id = req.params.id;
  const result = await updateFundTransferService(id, data);

  res.status(200).json({
    success: true,
    statusCode: httpStatus.OK,
    message: 'FundTransfer updated successfully',
    data: result,
  });
});

export const deleteFundTransferController = catchAsync(async (req, res) => {
  const id = req.params.id;
  await deleteFundTransferService(id);

  res.status(200).json({
    success: true,
    statusCode: httpStatus.OK,
    message: 'FundTransfer deleted successfully',
  });
});
