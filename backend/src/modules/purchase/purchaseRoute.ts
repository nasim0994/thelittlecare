import express from 'express';
import verifyValidate from '../../middlewares/verifyValidate';
import {
  addPurchaseController,
  deletePurchaseController,
  getAllPurchaseController,
  getAllSupplierDueReportController,
  getSinglePurchaseController,
  updatePurchaseController,
} from './purchaseController';
import {
  purchaseValidation,
  updatePurchaseValidation,
} from './purchaseValidation';
import { verifyPermission } from '../../middlewares/verifyPermission';
const Router = express.Router();

Router.post(
  '/add',
  verifyPermission('purchase', 'create'),
  verifyValidate(purchaseValidation),
  addPurchaseController,
);
Router.get(
  '/all',
  verifyPermission('purchase', 'read'),
  getAllPurchaseController,
);
Router.get('/supplier/due/all', getAllSupplierDueReportController);
Router.get('/:id', getSinglePurchaseController);
Router.put(
  '/update/:id',
  verifyPermission('purchase', 'update'),
  verifyValidate(updatePurchaseValidation),
  updatePurchaseController,
);
// Router.put(
//   '/update/status/:id',
//   verifyPermission('purchase', 'update'),
//   updatePurchaseStatusController,
// );
Router.delete(
  '/delete/:id',
  verifyPermission('purchase', 'delete'),
  deletePurchaseController,
);

export const purchaseRoute = Router;
