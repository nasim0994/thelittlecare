import httpStatus from 'http-status';
import AppError from '../../errors/AppError';
import { deleteFile } from '../../utils/deleteFile';
import { IShopBanner } from './shopBannerInterface';
import { ShopBanner } from './shopBannerModel';

export const addShopBannerService = async (data: IShopBanner) => {
  const isExist = await ShopBanner.findOne();
  if (isExist) {
    deleteFile(`./uploads/${data?.image}`);
    throw new AppError(httpStatus.BAD_REQUEST, 'Only one banner is allowed !');
  }
  const result = await ShopBanner.create(data);
  return result;
};

export const getShopBannerService = async () => {
  const result = await ShopBanner.findOne();
  return result;
};

export const getSingleShopBannerService = async (id: string) => {
  const result = await ShopBanner.findById(id);
  return result;
};

export const updateShopBannerService = async (
  id: string,
  data: IShopBanner,
) => {
  const isExist = await ShopBanner.findById(id);
  if (!isExist) {
    deleteFile(`./uploads/${data?.image}`);
    throw new AppError(httpStatus.NOT_FOUND, 'Banner not found !');
  }

  const result = await ShopBanner.findByIdAndUpdate(id, data, { new: true });
  if (result && data?.image) deleteFile(`./uploads/${isExist?.image}`);
  return result;
};

export const deleteShopBannerService = async (id: string) => {
  const isExist = await ShopBanner.findById(id);
  if (!isExist) {
    throw new AppError(httpStatus.NOT_FOUND, 'Banner not found !');
  }

  await ShopBanner.findByIdAndDelete(id);
  deleteFile(`./uploads/${isExist?.image}`);
  return true;
};
