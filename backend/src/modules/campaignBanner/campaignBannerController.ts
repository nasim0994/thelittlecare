import httpStatus from 'http-status';
import { catchAsync } from '../../utils/catchAsync';
import AppError from '../../errors/AppError';
import { deleteFile } from '../../utils/deleteFile';
import {
  addCampaignBannerService,
  deleteCampaignBannerService,
  getAllCampaignBannerService,
  getSingleCampaignBannerService,
  updateCampaignBannerService,
} from './campaignBannerService';

export const addCampaignBannerController = catchAsync(
  async (req, res, next) => {
    const image: string | undefined = req?.file?.filename;
    if (!image) throw new AppError(httpStatus.NOT_FOUND, 'Image is required !');

    const data = { ...req.body, image: `/campaignBanner/${image}` };

    try {
      const result = await addCampaignBannerService(data);

      res.status(200).json({
        success: true,
        message: 'Banner add successfully',
        data: result,
      });
    } catch (error) {
      if (image) deleteFile(`./uploads/campaignBanner/${image}`);
      next(error);
    }
  },
);

export const getAllCampaignBannerController = catchAsync(async (req, res) => {
  const result = await getAllCampaignBannerService();

  res.status(200).json({
    success: true,
    message: 'Banners get successfully',
    data: result,
  });
});

export const getSingleCampaignBannerController = catchAsync(
  async (req, res) => {
    const { id } = req.params;
    const result = await getSingleCampaignBannerService(id);

    res.status(200).json({
      success: true,
      message: 'Banner get successfully',
      data: result,
    });
  },
);

export const updateCampaignBannerController = catchAsync(
  async (req, res, next) => {
    const image: string | undefined = req?.file?.filename;
    const id = req.params.id;

    const data = {
      ...req.body,
      image: image ? `/campaignBanner/${image}` : undefined,
    };

    try {
      const result = await updateCampaignBannerService(id, data);

      res.status(200).json({
        success: true,
        message: 'Banner update successfully',
        data: result,
      });
    } catch (error) {
      if (image) deleteFile(`./uploads/campaignBanner/${image}`);
      next(error);
    }
  },
);

export const deleteCampaignBannerController = catchAsync(async (req, res) => {
  const { id } = req.params;
  await deleteCampaignBannerService(id);

  res.status(200).json({
    success: true,
    message: 'Banner delete successfully',
  });
});
