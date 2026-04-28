import express, { NextFunction, Request, Response } from 'express';
const Router = express.Router();
import { verifyPermission } from '../../../middlewares/verifyPermission';
import {
  addBrandController,
  deleteBrandController,
  getAllBrandController,
  getSingleBrandController,
  updateBrandController,
} from './brandController';
import { fileUploader } from '../../../utils/fileUploader';
const upload = fileUploader('brand').single('image');

Router.post(
  '/add',
  verifyPermission('brand', 'create'),
  upload,
  (req: Request, res: Response, next: NextFunction) => {
    req.body = req.body.data && JSON.parse(req.body.data);
    next();
  },
  addBrandController,
);
Router.get('/all', getAllBrandController);
Router.get('/:id', getSingleBrandController);
Router.patch(
  '/update/:id',
  verifyPermission('brand', 'update'),
  upload,
  (req: Request, res: Response, next: NextFunction) => {
    req.body = req.body.data && JSON.parse(req.body.data);
    next();
  },
  updateBrandController,
);
Router.delete(
  '/delete/:id',
  verifyPermission('brand', 'delete'),
  deleteBrandController,
);

export const brandRoute = Router;
