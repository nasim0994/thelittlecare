import express from 'express';
const Router = express.Router();
import verifyValidate from '../../middlewares/verifyValidate';
import { verifyPermission } from '../../middlewares/verifyPermission';
import {
  addManualPaymentHistoryController,
  deleteManualPaymentHistoryController,
  getAllManualPaymentHistoryController,
  getSingleManualPaymentHistoryController,
  updateManualPaymentHistoryController,
  updateManualPaymentHistoryStatusController,
} from './manualPaymentHistoryController';
import {
  manualPaymentHistoryValidation,
  updateManualPaymentHistoryValidation,
} from './manualPaymentHistoryValidation';

Router.post(
  '/add',
  verifyValidate(manualPaymentHistoryValidation),
  addManualPaymentHistoryController,
);
Router.get(
  '/all',
  verifyPermission('manual-payment-history', 'read'),
  getAllManualPaymentHistoryController,
);
Router.get(
  '/:id',
  verifyPermission('manual-payment-history', 'read'),
  getSingleManualPaymentHistoryController,
);
Router.patch(
  '/update/:id',
  verifyPermission('manual-payment-history', 'update'),
  verifyValidate(updateManualPaymentHistoryValidation),
  updateManualPaymentHistoryController,
);
Router.patch(
  '/update/status/:id',
  verifyPermission('manual-payment-history', 'update'),
  updateManualPaymentHistoryStatusController,
);
Router.delete(
  '/delete/:id',
  verifyPermission('manual-payment-history', 'delete'),
  deleteManualPaymentHistoryController,
);

export const manualPaymentHistoryRoute = Router;
