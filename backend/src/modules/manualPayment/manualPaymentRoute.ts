import express from 'express';
const Router = express.Router();
import verifyValidate from '../../middlewares/verifyValidate';
import { verifyPermission } from '../../middlewares/verifyPermission';
import {
  addManualPaymentController,
  deleteManualPaymentController,
  getAllManualPaymentController,
  getSingleManualPaymentController,
  updateManualPaymentController,
} from './manualPaymentController';
import {
  manualPaymentValidation,
  updateManualPaymentValidation,
} from './manualPaymentValidation';

Router.post(
  '/add',
  verifyPermission('manualPayment', 'create'),
  verifyValidate(manualPaymentValidation),
  addManualPaymentController,
);
Router.get('/all', getAllManualPaymentController);
Router.get('/:id', getSingleManualPaymentController);
Router.patch(
  '/update/:id',
  verifyPermission('manualPayment', 'update'),
  verifyValidate(updateManualPaymentValidation),
  updateManualPaymentController,
);
Router.delete(
  '/delete/:id',
  verifyPermission('manualPayment', 'delete'),
  deleteManualPaymentController,
);

export const manualPaymentRoute = Router;
