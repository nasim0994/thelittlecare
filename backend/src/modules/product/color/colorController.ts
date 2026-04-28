import { catchAsync } from '../../../utils/catchAsync';
import {
  addColorService,
  deleteColorService,
  getAllColorService,
  getSingleColorService,
  updateColorService,
} from './colorService';

export const addColorController = catchAsync(async (req, res) => {
  const result = await addColorService(req.body);

  res.status(200).json({
    success: true,
    message: 'Color add successfully',
    data: result,
  });
});

export const getAllColorController = catchAsync(async (req, res) => {
  const { meta, data } = await getAllColorService(req.query);

  res.status(200).json({
    success: true,
    message: 'Colors get successfully',
    meta,
    data,
  });
});

export const getSingleColorController = catchAsync(async (req, res) => {
  const { id } = req.params;
  const result = await getSingleColorService(id);

  res.status(200).json({
    success: true,
    message: 'Color get successfully',
    data: result,
  });
});

export const updateColorController = catchAsync(async (req, res) => {
  const id = req.params.id;

  const result = await updateColorService(id, req.body);

  res.status(200).json({
    success: true,
    message: 'Color update successfully',
    data: result,
  });
});

export const deleteColorController = catchAsync(async (req, res) => {
  const { id } = req.params;
  await deleteColorService(id);

  res.status(200).json({
    success: true,
    message: 'Color delete successfully',
  });
});
