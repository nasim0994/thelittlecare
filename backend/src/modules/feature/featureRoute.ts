import express, { NextFunction, Request, Response } from 'express';
const Router = express.Router();
import { verifyPermission } from '../../middlewares/verifyPermission';
import { fileUploader } from '../../utils/fileUploader';
import {
  addFeatureController,
  deleteFeatureController,
  getAllFeatureController,
  getSingleFeatureController,
  updateFeatureController,
} from './featureController';
const upload = fileUploader('feature').single('image');

Router.post(
  '/add',
  verifyPermission('feature', 'create'),
  upload,
  (req: Request, res: Response, next: NextFunction) => {
    req.body = req.body.data && JSON.parse(req.body.data);
    next();
  },
  addFeatureController,
);
Router.get('/all', getAllFeatureController);
Router.get('/:id', getSingleFeatureController);
Router.patch(
  '/update/:id',
  verifyPermission('feature', 'update'),
  upload,
  (req: Request, res: Response, next: NextFunction) => {
    req.body = req.body.data && JSON.parse(req.body.data);
    next();
  },
  updateFeatureController,
);
Router.delete(
  '/delete/:id',
  verifyPermission('feature', 'delete'),
  deleteFeatureController,
);

export const featureRoute = Router;
