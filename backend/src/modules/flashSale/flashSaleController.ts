import { catchAsync } from '../../utils/catchAsync';
import {
  addFlashSaleService,
  deleteFlashSaleService,
  getAllFlashSaleService,
  getSingleFlashSaleService,
  toggleFlashSaleService,
  updateFlashSaleService,
} from './flashSaleService';

export const addFlashSaleController = catchAsync(async (req, res) => {
  const result = await addFlashSaleService(req.body);

  res.status(200).json({
    success: true,
    message: 'FlashSale add successfully',
    data: result,
  });
});

export const getAllFlashSaleController = catchAsync(async (req, res) => {
  const result = await getAllFlashSaleService();

  res.status(200).json({
    success: true,
    message: 'FlashSales get successfully',
    data: result,
  });
});

export const getSingleFlashSaleController = catchAsync(async (req, res) => {
  const { id } = req.params;
  const result = await getSingleFlashSaleService(id);

  res.status(200).json({
    success: true,
    message: 'FlashSale get successfully',
    data: result,
  });
});

export const updateFlashSaleController = catchAsync(async (req, res) => {
  const id = req.params.id;

  const result = await updateFlashSaleService(id, req.body);

  res.status(200).json({
    success: true,
    message: 'FlashSale update successfully',
    data: result,
  });
});

export const toggleFlashSaleController = catchAsync(async (req, res) => {
  const id = req.params.id;

  const result = await toggleFlashSaleService(id);

  res.status(200).json({
    success: true,
    message: 'FlashSale toggle successfully',
    data: result,
  });
});

export const deleteFlashSaleController = catchAsync(async (req, res) => {
  const { id } = req.params;
  await deleteFlashSaleService(id);

  res.status(200).json({
    success: true,
    message: 'FlashSale delete successfully',
  });
});
