import express, { NextFunction, Request, Response } from 'express';
const Router = express.Router();
import { verifyPermission } from '../../../middlewares/verifyPermission';
import {
  addCategoryController,
  deleteCategoryController,
  getAllCategoryController,
  getAllCategoryWithChildController,
  getSingleCategoryController,
  updateCategoryController,
  updateCategoryFeatureController,
} from './categoryController';
import { fileUploader } from '../../../utils/fileUploader';
const upload = fileUploader('category').fields([
  { name: 'image', maxCount: 1 },
  { name: 'icon', maxCount: 1 },
]);

Router.post(
  '/add',
  verifyPermission('category', 'create'),
  upload,
  (req: Request, res: Response, next: NextFunction) => {
    req.body = req.body.data && JSON.parse(req.body.data);
    next();
  },
  addCategoryController,
);
Router.get('/all', getAllCategoryController);
Router.get('/all/with-child', getAllCategoryWithChildController);
Router.get('/:id', getSingleCategoryController);
Router.patch(
  '/update/:id',
  verifyPermission('category', 'update'),
  upload,
  (req: Request, res: Response, next: NextFunction) => {
    req.body = req.body.data && JSON.parse(req.body.data);
    next();
  },
  updateCategoryController,
);
Router.patch('/toggle-feature/:id', updateCategoryFeatureController);
Router.delete(
  '/delete/:id',
  verifyPermission('category', 'delete'),
  deleteCategoryController,
);

export const categoryRoute = Router;
