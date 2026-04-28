import express, { NextFunction, Request, Response } from 'express';
const Router = express.Router();
import { verifyPermission } from '../../middlewares/verifyPermission';
import {
  addCampaignBannerController,
  deleteCampaignBannerController,
  getAllCampaignBannerController,
  getSingleCampaignBannerController,
  updateCampaignBannerController,
} from './campaignBannerController';
import { fileUploader } from '../../utils/fileUploader';
const upload = fileUploader('campaignBanner').single('image');

Router.post(
  '/add',
  verifyPermission('campaignBanner', 'create'),
  upload,
  (req: Request, res: Response, next: NextFunction) => {
    req.body = req.body.data && JSON.parse(req.body.data);
    next();
  },
  addCampaignBannerController,
);
Router.get('/all', getAllCampaignBannerController);
Router.get('/:id', getSingleCampaignBannerController);
Router.patch(
  '/update/:id',
  verifyPermission('campaignBanner', 'update'),
  upload,
  (req: Request, res: Response, next: NextFunction) => {
    req.body = req.body.data && JSON.parse(req.body.data);
    next();
  },
  updateCampaignBannerController,
);
Router.delete(
  '/delete/:id',
  verifyPermission('campaignBanner', 'delete'),
  deleteCampaignBannerController,
);

export const campaignBannerRoute = Router;
