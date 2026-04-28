import httpStatus from 'http-status';
import AppError from '../../errors/AppError';
import { IVideoGallery } from './videoGalleryInterface';
import { VideoGallery } from './videoGalleryModel';

export const addVideoGalleryService = async (data: IVideoGallery) => {
  const result = await VideoGallery.create(data);
  return result;
};

export const getAllVideoGalleryService = async () => {
  const result = await VideoGallery.find({});
  return result;
};

export const getSingleVideoGalleryService = async (id: string) => {
  const result = await VideoGallery.findById(id);
  return result;
};

export const updateVideoGalleryService = async (
  id: string,
  data: IVideoGallery,
) => {
  const isExist = await VideoGallery.findById(id);
  if (!isExist)
    throw new AppError(httpStatus.NOT_FOUND, 'VideoGallery not found !');

  const result = await VideoGallery.findByIdAndUpdate(id, data, { new: true });
  return result;
};

export const deleteVideoGalleryService = async (id: string) => {
  const isExist = await VideoGallery.findById(id);
  if (!isExist)
    throw new AppError(httpStatus.NOT_FOUND, 'VideoGallery not found !');

  await VideoGallery.findByIdAndDelete(id);
  return true;
};
