import { catchAsync } from '../../utils/catchAsync';
import {
  addOrderService,
  deleteMultiOrderService,
  deleteOrderService,
  getAllOrdersService,
  getOrderByIdService,
  trackOrderService,
  updateOrderService,
  updateOrderStatusService,
} from './orderService';

export const addOrderController = catchAsync(async (req, res) => {
  const result = await addOrderService(req.body);

  res.status(200).json({
    success: true,
    message: 'order add successfully',
    data: result,
  });
});

export const getAllOrdersController = catchAsync(async (req, res) => {
  const { meta, data } = await getAllOrdersService(req.query);

  res.status(200).json({
    success: true,
    message: 'All orders retrieved successfully',
    meta,
    data,
  });
});

export const getOrderByIdController = catchAsync(async (req, res) => {
  const { id } = req.params;
  const result = await getOrderByIdService(id);

  res.status(200).json({
    success: true,
    message: 'Order retrieved successfully',
    data: result,
  });
});

export const updateOrderController = catchAsync(async (req, res) => {
  const result = await updateOrderService(req.params.id, req.body);

  res.status(200).json({
    success: true,
    message: 'Order updated successfully',
    data: result,
  });
});

export const updateOrderStatusController = catchAsync(async (req, res) => {
  const data = req.body;
  const result = await updateOrderStatusService(req.params.id, data);

  res.status(200).json({
    success: true,
    message: 'Order status updated successfully',
    data: result,
  });
});

export const deleteOrderController = catchAsync(async (req, res) => {
  const result = await deleteOrderService(req.params.id);

  res.status(200).json({
    success: true,
    message: 'Order deleted successfully',
    data: result,
  });
});

export const deleteMultiOrderController = catchAsync(async (req, res) => {
  const result = await deleteMultiOrderService(req.body.ids);

  res.status(200).json({
    success: true,
    message: 'Orders deleted successfully',
    data: result,
  });
});

export const trackOrderController = catchAsync(async (req, res) => {
  const result = await trackOrderService(req.query);

  res.status(200).json({
    success: true,
    message: 'Track order get successfully',
    data: result,
  });
});
