import { catchAsync } from '../../utils/catchAsync';
import httpStatus from 'http-status';
import {
  addPurchaseReturnService,
  deletePurchaseReturnService,
  getAllPurchaseReturnService,
  getSinglePurchaseReturnService,
  updatePurchaseReturnService,
} from './purchaseReturnService';

export const addPurchaseReturnController = catchAsync(async (req, res) => {
  const data = req.body;
  const result = await addPurchaseReturnService(data);

  res.status(200).json({
    success: true,
    message: 'PurchaseReturn created successfully',
    data: result,
  });
});

export const getAllPurchaseReturnController = catchAsync(async (req, res) => {
  const { meta, data } = await getAllPurchaseReturnService(req.query);

  res.status(200).json({
    success: true,
    statusCode: httpStatus.OK,
    message: 'PurchaseReturns get successfully!',
    meta,
    data,
  });
});

export const getSinglePurchaseReturnController = catchAsync(
  async (req, res) => {
    const id = req.params.id;
    const result = await getSinglePurchaseReturnService(id);

    res.status(200).json({
      success: true,
      statusCode: httpStatus.OK,
      message: 'PurchaseReturn get successfully',
      data: result,
    });
  },
);

export const updatePurchaseReturnController = catchAsync(async (req, res) => {
  const data = req.body;
  const id = req.params.id;
  const result = await updatePurchaseReturnService(id, data);

  res.status(200).json({
    success: true,
    statusCode: httpStatus.OK,
    message: 'PurchaseReturn updated successfully',
    data: result,
  });
});

export const deletePurchaseReturnController = catchAsync(async (req, res) => {
  const id = req.params.id;
  await deletePurchaseReturnService(id);

  res.status(200).json({
    success: true,
    statusCode: httpStatus.OK,
    message: 'PurchaseReturn deleted successfully',
  });
});
