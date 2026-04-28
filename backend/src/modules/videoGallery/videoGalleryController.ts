import { catchAsync } from '../../utils/catchAsync';
import {
  addVideoGalleryService,
  deleteVideoGalleryService,
  getAllVideoGalleryService,
  getSingleVideoGalleryService,
  updateVideoGalleryService,
} from './videoGalleryService';

export const addVideoGalleryController = catchAsync(async (req, res) => {
  const result = await addVideoGalleryService(req.body);

  res.status(200).json({
    success: true,
    message: 'VideoGallery add successfully',
    data: result,
  });
});

export const getAllVideoGalleryController = catchAsync(async (req, res) => {
  const result = await getAllVideoGalleryService();

  res.status(200).json({
    success: true,
    message: 'VideoGalleries get successfully',
    data: result,
  });
});

export const getSingleVideoGalleryController = catchAsync(async (req, res) => {
  const { id } = req.params;
  const result = await getSingleVideoGalleryService(id);

  res.status(200).json({
    success: true,
    message: 'VideoGallery get successfully',
    data: result,
  });
});

export const updateVideoGalleryController = catchAsync(async (req, res) => {
  const id = req.params.id;

  const result = await updateVideoGalleryService(id, req.body);

  res.status(200).json({
    success: true,
    message: 'VideoGallery update successfully',
    data: result,
  });
});

export const deleteVideoGalleryController = catchAsync(async (req, res) => {
  const { id } = req.params;
  await deleteVideoGalleryService(id);

  res.status(200).json({
    success: true,
    message: 'VideoGallery delete successfully',
  });
});
