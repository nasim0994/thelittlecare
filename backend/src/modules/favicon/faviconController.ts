import {
  addFaviconService,
  getFaviconService,
  updateFaviconService,
} from './faviconService';
import httpStatus from 'http-status';
import { catchAsync } from '../../utils/catchAsync';
import AppError from '../../errors/AppError';
import { deleteFile } from '../../utils/deleteFile';

export const addFavicon = catchAsync(async (req, res, next) => {
  const favicon: string | undefined = req?.file?.filename;

  if (!favicon)
    throw new AppError(httpStatus.NOT_FOUND, 'Favicon is required !');

  const data = { favicon: `/favicon/${favicon}` };

  try {
    const result = await addFaviconService(data);

    res.status(200).json({
      success: true,
      message: 'Favicon add successfully',
      data: result,
    });
  } catch (error) {
    deleteFile(`./uploads/favicon/${favicon}`);
    next(error);
  }
});

export const getFavicon = catchAsync(async (req, res) => {
  const result = await getFaviconService();

  res.status(200).json({
    success: true,
    message: 'Favicon get successfully',
    data: result,
  });
});

export const updateFavicon = catchAsync(async (req, res, next) => {
  const favicon: string | undefined = req?.file?.filename;
  const id = req.params.id;

  if (!favicon)
    throw new AppError(httpStatus.NOT_FOUND, 'Favicon is required !');

  const data = { favicon: `/favicon/${favicon}` };

  try {
    const result = await updateFaviconService(data, id);

    res.status(200).json({
      success: true,
      message: 'Favicon update successfully',
      data: result,
    });
  } catch (error) {
    deleteFile(`./uploads/favicon/${favicon}`);
    next(error);
  }
});
