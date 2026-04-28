import httpStatus from 'http-status';
import AppError from '../../errors/AppError';
import { deleteFile } from '../../utils/deleteFile';
import { ICampaignBanner } from './campaignBannerInterface';
import { CampaignBanner } from './campaignBannerModel';

export const addCampaignBannerService = async (data: ICampaignBanner) => {
  const result = await CampaignBanner.create(data);
  return result;
};

export const getAllCampaignBannerService = async () => {
  const result = await CampaignBanner.find({});
  return result;
};

export const getSingleCampaignBannerService = async (id: string) => {
  const result = await CampaignBanner.findById(id);
  return result;
};

export const updateCampaignBannerService = async (
  id: string,
  data: ICampaignBanner,
) => {
  const isExist = await CampaignBanner.findById(id);
  if (!isExist) {
    deleteFile(`./uploads/${data?.image}`);
    throw new AppError(httpStatus.NOT_FOUND, 'CampaignBanner not found !');
  }

  const result = await CampaignBanner.findByIdAndUpdate(id, data, {
    new: true,
  });

  if (result && data?.image) deleteFile(`./uploads/${isExist?.image}`);

  return result;
};

export const deleteCampaignBannerService = async (id: string) => {
  const isExist = await CampaignBanner.findById(id);
  if (!isExist) {
    throw new AppError(httpStatus.NOT_FOUND, 'CampaignBanner not found !');
  }

  const result = await CampaignBanner.findByIdAndDelete(id);
  if (result) deleteFile(`./uploads/${isExist?.image}`);
  return true;
};
