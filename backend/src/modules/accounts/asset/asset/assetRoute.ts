import express from 'express';
import {
  createAssetController,
  deleteAssetController,
  getAllAssetController,
  getServiceByIdController,
  updateAssetController,
} from './assetController';
import { assetValidation, updateAssetValidation } from './assetValidation';
import { verifyPermission } from '../../../../middlewares/verifyPermission';
import verifyValidate from '../../../../middlewares/verifyValidate';
const Router = express.Router();

Router.get('/all', verifyPermission('asset', 'read'), getAllAssetController);
Router.post(
  '/add',
  verifyPermission('asset', 'create'),
  verifyValidate(assetValidation),
  createAssetController,
);
Router.get('/:id', verifyPermission('asset', 'read'), getServiceByIdController);
Router.put(
  '/update/:id',
  verifyPermission('asset', 'update'),
  verifyValidate(updateAssetValidation),
  updateAssetController,
);
Router.delete(
  '/delete/:id',
  verifyPermission('asset', 'delete'),
  deleteAssetController,
);

export const assetRoute = Router;
