import express, { NextFunction, Request, Response } from 'express';
const Router = express.Router();
import { verifyPermission } from '../../middlewares/verifyPermission';
import {
  addShopBannerController,
  deleteShopBannerController,
  getShopBannerController,
  getSingleShopBannerController,
  updateShopBannerController,
} from './shopBannerController';
import { fileUploader } from '../../utils/fileUploader';
const upload = fileUploader('shopBanner').single('image');

Router.post(
  '/add',
  verifyPermission('shopBanner', 'create'),
  upload,
  (req: Request, res: Response, next: NextFunction) => {
    req.body = req.body.data && JSON.parse(req.body.data);
    next();
  },
  addShopBannerController,
);
Router.get('/', getShopBannerController);
Router.get('/:id', getSingleShopBannerController);
Router.patch(
  '/update/:id',
  verifyPermission('shopBanner', 'update'),
  upload,
  (req: Request, res: Response, next: NextFunction) => {
    req.body = req.body.data && JSON.parse(req.body.data);
    next();
  },
  updateShopBannerController,
);
Router.delete(
  '/delete/:id',
  verifyPermission('shopBanner', 'delete'),
  deleteShopBannerController,
);

export const shopBannerRoute = Router;
