import express from 'express';
const Router = express.Router();
import verifyValidate from '../../middlewares/verifyValidate';
import { verifyPermission } from '../../middlewares/verifyPermission';
import {
  addShippingConfigController,
  deleteShippingConfigController,
  getAllShippingConfigController,
  getSingleShippingConfigController,
  updateShippingConfigController,
} from './shippingConfigController';
import {
  shippingConfigValidation,
  updateShippingConfigValidation,
} from './shippingConfigValidation';

Router.post(
  '/add',
  verifyPermission('shippingConfig', 'create'),
  verifyValidate(shippingConfigValidation),
  addShippingConfigController,
);
Router.get('/all', getAllShippingConfigController);
Router.get('/:id', getSingleShippingConfigController);
Router.patch(
  '/update/:id',
  verifyPermission('shippingConfig', 'update'),
  verifyValidate(updateShippingConfigValidation),
  updateShippingConfigController,
);
Router.delete(
  '/delete/:id',
  verifyPermission('shippingConfig', 'delete'),
  deleteShippingConfigController,
);

export const shippingConfigRoute = Router;
