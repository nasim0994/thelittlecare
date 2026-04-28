import { catchAsync } from '../../utils/catchAsync';
import {
  addReviewService,
  deleteReviewService,
  getAllReviewService,
  updateReviewService,
} from './reviewService';

export const addReviewController = catchAsync(async (req, res) => {
  const result = await addReviewService(req.body);

  res.status(200).json({
    success: true,
    message: 'Review added successfully',
    data: result,
  });
});

export const getAllReviewController = catchAsync(async (req, res) => {
  const { meta, data } = await getAllReviewService(req.query);
  res.status(200).json({
    success: true,
    message: 'Review added successfully',
    meta,
    data,
  });
});

export const deleteReviewController = catchAsync(async (req, res) => {
  const { id } = req.params;
  const data = req.body;

  await deleteReviewService(id, data);

  res.status(200).json({
    success: true,
    message: 'Review deleted successfully',
  });
});

export const updateReviewController = catchAsync(async (req, res) => {
  const { id } = req.params;
  const data = req.body;

  await updateReviewService(id, data);

  res.status(200).json({
    success: true,
    message: 'Review updated successfully',
  });
});
