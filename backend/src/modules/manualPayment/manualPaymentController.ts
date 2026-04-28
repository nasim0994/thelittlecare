import { catchAsync } from '../../utils/catchAsync';
import {
  addManualPaymentService,
  deleteManualPaymentService,
  getAllManualPaymentService,
  getSingleManualPaymentService,
  updateManualPaymentService,
} from './manualPaymentService';

export const addManualPaymentController = catchAsync(async (req, res) => {
  const result = await addManualPaymentService(req.body);

  res.status(200).json({
    success: true,
    message: 'ManualPayment add successfully',
    data: result,
  });
});

export const getAllManualPaymentController = catchAsync(async (req, res) => {
  const result = await getAllManualPaymentService();

  res.status(200).json({
    success: true,
    message: 'ManualPayments get successfully',
    data: result,
  });
});

export const getSingleManualPaymentController = catchAsync(async (req, res) => {
  const { id } = req.params;
  const result = await getSingleManualPaymentService(id);

  res.status(200).json({
    success: true,
    message: 'ManualPayment get successfully',
    data: result,
  });
});

export const updateManualPaymentController = catchAsync(async (req, res) => {
  const id = req.params.id;

  const result = await updateManualPaymentService(id, req.body);

  res.status(200).json({
    success: true,
    message: 'ManualPayment update successfully',
    data: result,
  });
});

export const deleteManualPaymentController = catchAsync(async (req, res) => {
  const { id } = req.params;
  await deleteManualPaymentService(id);

  res.status(200).json({
    success: true,
    message: 'ManualPayment delete successfully',
  });
});
