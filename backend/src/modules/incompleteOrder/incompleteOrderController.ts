import { catchAsync } from '../../utils/catchAsync';
import {
  addIncompleteOrderService,
  deleteIncompleteOrderService,
  deleteMultiIncompleteOrderService,
  getAllIncompleteOrderService,
  getSingleIncompleteOrderService,
  updateIncompleteOrderService,
} from './incompleteOrderService';

export const addIncompleteOrderController = catchAsync(async (req, res) => {
  const result = await addIncompleteOrderService(req.body);

  res.status(200).json({
    success: true,
    message: 'IncompleteOrder add successfully',
    data: result,
  });
});

export const getAllIncompleteOrderController = catchAsync(async (req, res) => {
  const { meta, data } = await getAllIncompleteOrderService(req.query);

  res.status(200).json({
    success: true,
    message: 'IncompleteOrders get successfully',
    meta,
    data,
  });
});

export const getSingleIncompleteOrderController = catchAsync(
  async (req, res) => {
    const { id } = req.params;
    const result = await getSingleIncompleteOrderService(id);

    res.status(200).json({
      success: true,
      message: 'IncompleteOrder get successfully',
      data: result,
    });
  },
);

export const updateIncompleteOrderController = catchAsync(async (req, res) => {
  const id = req.params.id;

  const result = await updateIncompleteOrderService(id, req.body);

  res.status(200).json({
    success: true,
    message: 'IncompleteOrder update successfully',
    data: result,
  });
});

export const deleteIncompleteOrderController = catchAsync(async (req, res) => {
  const { id } = req.params;
  await deleteIncompleteOrderService(id);

  res.status(200).json({
    success: true,
    message: 'IncompleteOrder delete successfully',
  });
});

export const deleteMultiIncompleteOrderController = catchAsync(
  async (req, res) => {
    const ids = req.body.ids;
    await deleteMultiIncompleteOrderService(ids);

    res.status(200).json({
      success: true,
      message: 'Incomplete Orders delete successfully',
    });
  },
);
