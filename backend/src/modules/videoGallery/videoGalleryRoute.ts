import express from 'express';
const Router = express.Router();
import verifyValidate from '../../middlewares/verifyValidate';
import { verifyPermission } from '../../middlewares/verifyPermission';
import {
  addVideoGalleryController,
  deleteVideoGalleryController,
  getAllVideoGalleryController,
  getSingleVideoGalleryController,
  updateVideoGalleryController,
} from './videoGalleryController';
import {
  updateVideoGalleryValidation,
  videoGalleryValidation,
} from './videoGalleryValidation';

Router.post(
  '/add',
  verifyPermission('videoGallery', 'create'),
  verifyValidate(videoGalleryValidation),
  addVideoGalleryController,
);
Router.get('/', getAllVideoGalleryController);
Router.get('/:id', getSingleVideoGalleryController);
Router.patch(
  '/update/:id',
  verifyPermission('videoGallery', 'update'),
  verifyValidate(updateVideoGalleryValidation),
  updateVideoGalleryController,
);
Router.delete(
  '/:id',
  verifyPermission('videoGallery', 'delete'),
  deleteVideoGalleryController,
);

export const videoGalleryRoute = Router;
