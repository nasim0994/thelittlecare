import express from 'express';
import verifyValidate from '../../middlewares/verifyValidate';
import {
  addPurchaseReturnController,
  deletePurchaseReturnController,
  getAllPurchaseReturnController,
  getSinglePurchaseReturnController,
  updatePurchaseReturnController,
} from './purchaseReturnController';
import {
  purchaseReturnValidation,
  updatePurchaseReturnValidation,
} from './purchaseReturnValidation';
import { verifyPermission } from '../../middlewares/verifyPermission';
const Router = express.Router();

Router.post(
  '/add',
  verifyPermission('purchaseReturn', 'create'),
  verifyValidate(purchaseReturnValidation),
  addPurchaseReturnController,
);
Router.get('/all', getAllPurchaseReturnController);
Router.get('/:id', getSinglePurchaseReturnController);
Router.patch(
  '/update/:id',
  verifyPermission('purchaseReturn', 'update'),
  verifyValidate(updatePurchaseReturnValidation),
  updatePurchaseReturnController,
);

Router.delete(
  '/delete/:id',
  verifyPermission('purchaseReturn', 'delete'),
  deletePurchaseReturnController,
);

export const purchaseReturnRoute = Router;
