import httpStatus from 'http-status';
import {
  addPaymentMethodService,
  deletePaymentMethodService,
  getAllPaymentMethodService,
  getSinglePaymentMethodService,
  updatePaymentMethodService,
} from './paymentMethodService';
import { catchAsync } from '../../../utils/catchAsync';

export const addPaymentMethodController = catchAsync(async (req, res) => {
  const data = req.body;
  const result = await addPaymentMethodService(data);

  res.status(200).json({
    success: true,
    message: 'PaymentMethod created successfully',
    data: result,
  });
});

export const getAllPaymentMethodController = catchAsync(async (req, res) => {
  const { meta, data } = await getAllPaymentMethodService(req.query);

  res.status(200).json({
    success: true,
    statusCode: httpStatus.OK,
    message: 'PaymentMethods get successfully!',
    meta,
    data,
  });
});

export const getSinglePaymentMethodController = catchAsync(async (req, res) => {
  const id = req.params.id;
  const result = await getSinglePaymentMethodService(id);

  res.status(200).json({
    success: true,
    statusCode: httpStatus.OK,
    message: 'PaymentMethod get successfully',
    data: result,
  });
});

export const updatePaymentMethodController = catchAsync(async (req, res) => {
  const data = req.body;
  const id = req.params.id;
  const result = await updatePaymentMethodService(id, data);

  res.status(200).json({
    success: true,
    statusCode: httpStatus.OK,
    message: 'PaymentMethod updated successfully',
    data: result,
  });
});

export const deletePaymentMethodController = catchAsync(async (req, res) => {
  const id = req.params.id;
  await deletePaymentMethodService(id);

  res.status(200).json({
    success: true,
    statusCode: httpStatus.OK,
    message: 'PaymentMethod deleted successfully',
  });
});
