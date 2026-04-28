import { catchAsync } from '../../utils/catchAsync';
import httpStatus from 'http-status';
import {
  addPurchaseService,
  deletePurchaseService,
  getAllPurchaseService,
  getAllSupplierDueReportService,
  getSinglePurchaseService,
  updatePurchaseService,
} from './purchaseService';

export const addPurchaseController = catchAsync(async (req, res) => {
  const data = req.body;
  const result = await addPurchaseService(data);

  res.status(200).json({
    success: true,
    message: 'Purchase created successfully',
    data: result,
  });
});

export const getAllPurchaseController = catchAsync(async (req, res) => {
  const { meta, data } = await getAllPurchaseService(req.query);

  res.status(200).json({
    success: true,
    statusCode: httpStatus.OK,
    message: 'Purchases get successfully!',
    meta,
    data,
  });
});

export const getSinglePurchaseController = catchAsync(async (req, res) => {
  const id = req.params.id;
  const result = await getSinglePurchaseService(id);

  res.status(200).json({
    success: true,
    statusCode: httpStatus.OK,
    message: 'Purchase get successfully',
    data: result,
  });
});

export const updatePurchaseController = catchAsync(async (req, res) => {
  const data = req.body;
  const id = req.params.id;
  const result = await updatePurchaseService(id, data);

  res.status(200).json({
    success: true,
    statusCode: httpStatus.OK,
    message: 'Purchase updated successfully',
    data: result,
  });
});

export const deletePurchaseController = catchAsync(async (req, res) => {
  const id = req.params.id;
  await deletePurchaseService(id);

  res.status(200).json({
    success: true,
    statusCode: httpStatus.OK,
    message: 'Purchase deleted successfully',
  });
});

export const getAllSupplierDueReportController = catchAsync(
  async (req, res) => {
    const { meta, data } = await getAllSupplierDueReportService(req.query);

    res.status(200).json({
      success: true,
      statusCode: httpStatus.OK,
      message: 'Supplier due report get successfully!',
      meta,
      data,
    });
  },
);

// export const updatePurchaseStatusController = catchAsync(async (req, res) => {
//   const id = req.params.id;
//   const { status } = req.body;
//   const result = await updatePurchaseStatusService(id, status);

//   res.status(200).json({
//     success: true,
//     statusCode: httpStatus.OK,
//     message: 'Purchase status updated successfully',
//     data: result,
//   });
// });
