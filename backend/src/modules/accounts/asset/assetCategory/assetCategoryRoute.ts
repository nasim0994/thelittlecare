import express from 'express';
import {
  createAssetCategoryController,
  deleteAssetCategoryController,
  getAllAssetCategoryController,
  getServiceByIdController,
  updateAssetCategoryController,
} from './assetCategoryController';
import { assetCategoryValidation } from './assetCategoryValidation';
import { verifyPermission } from '../../../../middlewares/verifyPermission';
import verifyValidate from '../../../../middlewares/verifyValidate';
const Router = express.Router();

Router.get(
  '/all',
  verifyPermission('asset-category', 'read'),
  getAllAssetCategoryController,
);
Router.post(
  '/add',
  verifyPermission('asset-category', 'create'),
  verifyValidate(assetCategoryValidation),
  createAssetCategoryController,
);
Router.get(
  '/:id',
  verifyPermission('asset-category', 'read'),
  getServiceByIdController,
);
Router.put(
  '/update/:id',
  verifyPermission('asset-category', 'update'),
  verifyValidate(assetCategoryValidation),
  updateAssetCategoryController,
);
Router.delete(
  '/delete/:id',
  verifyPermission('asset-category', 'delete'),
  deleteAssetCategoryController,
);

export const assetCategoryRoute = Router;
