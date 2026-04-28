import httpStatus from 'http-status';
import AppError from '../../errors/AppError';
import { deleteFile } from '../../utils/deleteFile';
import { Favicon } from './faviconModel';
import { IFavicon } from './faviconInterface';

export const addFaviconService = async (data: IFavicon) => {
  const isExist = await Favicon.findOne();
  if (isExist) {
    deleteFile(`./uploads/${data.favicon}`);
    throw new AppError(httpStatus.CONFLICT, 'Favicon already exist !');
  }

  const result = await Favicon.create(data);
  return result;
};

export const getFaviconService = async () => {
  const result = await Favicon.findOne();
  return result;
};

export const updateFaviconService = async (data: IFavicon, id: string) => {
  const isExist = await Favicon.findById(id);
  if (!isExist) {
    deleteFile(`./uploads/${data.favicon}`);
    throw new AppError(httpStatus.NOT_FOUND, 'favicon not found !');
  }

  const result = await Favicon.findByIdAndUpdate(id, data, { new: true });

  if (result?.favicon && data?.favicon && isExist?.favicon) {
    deleteFile(`./uploads/${isExist?.favicon}`);
  }

  return result;
};
