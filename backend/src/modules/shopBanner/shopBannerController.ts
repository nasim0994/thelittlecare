import httpStatus from 'http-status';
import { catchAsync } from '../../utils/catchAsync';
import AppError from '../../errors/AppError';
import { deleteFile } from '../../utils/deleteFile';
import {
  addShopBannerService,
  deleteShopBannerService,
  getShopBannerService,
  getSingleShopBannerService,
  updateShopBannerService,
} from './shopBannerService';

export const addShopBannerController = catchAsync(async (req, res, next) => {
  const image: string | undefined = req?.file?.filename;
  if (!image) throw new AppError(httpStatus.NOT_FOUND, 'Image is required !');

  const data = { image: `/shopBanner/${image}` };

  try {
    const result = await addShopBannerService(data);

    res.status(200).json({
      success: true,
      message: 'Banner add successfully',
      data: result,
    });
  } catch (error) {
    if (image) deleteFile(`./uploads/shopBanner/${image}`);
    next(error);
  }
});

export const getShopBannerController = catchAsync(async (req, res) => {
  const result = await getShopBannerService();

  res.status(200).json({
    success: true,
    message: 'Banners get successfully',
    data: result,
  });
});

export const getSingleShopBannerController = catchAsync(async (req, res) => {
  const { id } = req.params;
  const result = await getSingleShopBannerService(id);

  res.status(200).json({
    success: true,
    message: 'Banner get successfully',
    data: result,
  });
});

export const updateShopBannerController = catchAsync(async (req, res, next) => {
  const image: string | undefined = req?.file?.filename;
  const id = req.params.id;

  if (!image) throw new AppError(httpStatus.NOT_FOUND, 'Image is required !');

  const data = { image: `/shopBanner/${image}` };

  try {
    const result = await updateShopBannerService(id, data);

    res.status(200).json({
      success: true,
      message: 'Banner update successfully',
      data: result,
    });
  } catch (error) {
    if (image) deleteFile(`./uploads/shopBanner/${image}`);
    next(error);
  }
});

export const deleteShopBannerController = catchAsync(async (req, res) => {
  const { id } = req.params;
  await deleteShopBannerService(id);

  res.status(200).json({
    success: true,
    message: 'Banner delete successfully',
  });
});
