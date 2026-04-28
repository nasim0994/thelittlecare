import express, { NextFunction, Request, Response } from 'express';
import {
  createProductController,
  deleteProductController,
  getAllProductController,
  getAllShopProductController,
  getByIdProductController,
  getBySlugProductController,
  trueProductIsShowController,
  updateProductActiveController,
  updateProductController,
  updateProductFeatureController,
} from './productController';
import { verifyPermission } from '../../../middlewares/verifyPermission';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
const Router = express.Router();

// Multer storage setup
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const uploadPath = path.join(process.cwd(), 'uploads', 'product');

    try {
      if (!fs.existsSync(uploadPath)) {
        fs.mkdirSync(uploadPath, { recursive: true });
      }

      cb(null, uploadPath);
    } catch (error) {
      cb(error as Error, '');
    }
  },

  filename: function (req, file, cb) {
    const ext = path.extname(file.originalname);
    const name = path.basename(file.originalname, ext);
    const safeName = name.replace(/\s+/g, '_');
    cb(
      null,
      `${Date.now()}-${Math.round(Math.random() * 1e9)}-${safeName}${ext}`,
    );
  },
});

const upload = multer({
  storage: storage,
}).fields([
  { name: 'thumbnail', maxCount: 1 },
  { name: 'sizeChart', maxCount: 1 },
  { name: 'gallery' },
]);

Router.get('/all', getAllProductController);
Router.get('/all-shop', getAllShopProductController);
Router.post(
  '/add',
  verifyPermission('product', 'create'),
  upload,
  (req: Request, res: Response, next: NextFunction) => {
    req.body = req.body.data && JSON.parse(req.body.data);
    next();
  },
  createProductController,
);
Router.get('/:id', getByIdProductController);
Router.get('/slug/:slug', getBySlugProductController);
Router.patch(
  '/update/:id',
  verifyPermission('product', 'update'),
  upload,
  (req: Request, res: Response, next: NextFunction) => {
    req.body = req.body.data && JSON.parse(req.body.data);
    next();
  },
  updateProductController,
);
Router.patch('/isShow-true/:id', trueProductIsShowController);
Router.patch('/toggle-feature/:id', updateProductFeatureController);
Router.patch('/toggle-active/:id', updateProductActiveController);
Router.delete(
  '/delete/:id',
  verifyPermission('product', 'delete'),
  deleteProductController,
);

export const productRoute = Router;
