import httpStatus from 'http-status';
import { catchAsync } from '../../utils/catchAsync';
import AppError from '../../errors/AppError';
import { deleteFile } from '../../utils/deleteFile';
import {
  addHowItWorkService,
  deleteHowItWorkService,
  getAllHowItWorkService,
  getSingleHowItWorkService,
  updateHowItWorkService,
} from './howItWorkService';

export const addHowItWorkController = catchAsync(async (req, res, next) => {
  const image: string | undefined = req?.file?.filename;
  if (!image) throw new AppError(httpStatus.NOT_FOUND, 'Image is required !');

  const data = { image: `/howItWork/${image}`, ...req.body };

  try {
    const result = await addHowItWorkService(data);

    res.status(200).json({
      success: true,
      message: 'HowItWork add successfully',
      data: result,
    });
  } catch (error) {
    if (image) deleteFile(`./uploads/howItWork/${image}`);
    next(error);
  }
});

export const getAllHowItWorkController = catchAsync(async (req, res) => {
  const result = await getAllHowItWorkService();

  res.status(200).json({
    success: true,
    message: 'HowItWorks get successfully',
    data: result,
  });
});

export const getSingleHowItWorkController = catchAsync(async (req, res) => {
  const { id } = req.params;
  const result = await getSingleHowItWorkService(id);

  res.status(200).json({
    success: true,
    message: 'HowItWork get successfully',
    data: result,
  });
});

export const updateHowItWorkController = catchAsync(async (req, res, next) => {
  const image: string | undefined = req?.file?.filename;
  const id = req.params.id;

  const data = {
    image: image ? `/howItWork/${image}` : undefined,
    ...req.body,
  };

  try {
    const result = await updateHowItWorkService(id, data);

    res.status(200).json({
      success: true,
      message: 'HowItWork update successfully',
      data: result,
    });
  } catch (error) {
    if (image) deleteFile(`./uploads/howItWork/${image}`);
    next(error);
  }
});

export const deleteHowItWorkController = catchAsync(async (req, res) => {
  const { id } = req.params;
  await deleteHowItWorkService(id);

  res.status(200).json({
    success: true,
    message: 'HowItWork delete successfully',
  });
});
