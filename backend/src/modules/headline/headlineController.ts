import { catchAsync } from '../../utils/catchAsync';
import {
  addHeadlineService,
  deleteHeadlineService,
  getAllHeadlineService,
  getSingleHeadlineService,
  updateHeadlineService,
} from './headlineService';

export const addHeadlineController = catchAsync(async (req, res) => {
  const result = await addHeadlineService(req.body);

  res.status(200).json({
    success: true,
    message: 'Headline add successfully',
    data: result,
  });
});

export const getAllHeadlineController = catchAsync(async (req, res) => {
  const result = await getAllHeadlineService();

  res.status(200).json({
    success: true,
    message: 'Headlines get successfully',
    data: result,
  });
});

export const getSingleHeadlineController = catchAsync(async (req, res) => {
  const { id } = req.params;
  const result = await getSingleHeadlineService(id);

  res.status(200).json({
    success: true,
    message: 'Headline get successfully',
    data: result,
  });
});

export const updateHeadlineController = catchAsync(async (req, res) => {
  const id = req.params.id;

  const result = await updateHeadlineService(id, req.body);

  res.status(200).json({
    success: true,
    message: 'Headline update successfully',
    data: result,
  });
});

export const deleteHeadlineController = catchAsync(async (req, res) => {
  const { id } = req.params;
  await deleteHeadlineService(id);

  res.status(200).json({
    success: true,
    message: 'Headline delete successfully',
  });
});
