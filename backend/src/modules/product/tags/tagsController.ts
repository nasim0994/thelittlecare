import { catchAsync } from '../../../utils/catchAsync';
import {
  addTagsService,
  deleteTagsService,
  getAllTagsService,
  getSingleTagsService,
  updateTagsService,
} from './tagsService';

export const addTagsController = catchAsync(async (req, res) => {
  const result = await addTagsService(req.body);

  res.status(200).json({
    success: true,
    message: 'Tags add successfully',
    data: result,
  });
});

export const getAllTagsController = catchAsync(async (req, res) => {
  const result = await getAllTagsService();

  res.status(200).json({
    success: true,
    message: 'Tags get successfully',
    data: result,
  });
});

export const getSingleTagsController = catchAsync(async (req, res) => {
  const { id } = req.params;
  const result = await getSingleTagsService(id);

  res.status(200).json({
    success: true,
    message: 'Tags get successfully',
    data: result,
  });
});

export const updateTagsController = catchAsync(async (req, res) => {
  const id = req.params.id;

  const result = await updateTagsService(id, req.body);

  res.status(200).json({
    success: true,
    message: 'Tags update successfully',
    data: result,
  });
});

export const deleteTagsController = catchAsync(async (req, res) => {
  const { id } = req.params;
  await deleteTagsService(id);

  res.status(200).json({
    success: true,
    message: 'Tags delete successfully',
  });
});
