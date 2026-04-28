import express from 'express';
import {
  addPaymentMethodController,
  deletePaymentMethodController,
  getAllPaymentMethodController,
  getSinglePaymentMethodController,
  updatePaymentMethodController,
} from './paymentMethodController';
import {
  updatePaymentMethodValidation,
  paymentMethodValidation,
} from './paymentMethodValidation';
import { verifyPermission } from '../../../middlewares/verifyPermission';
import verifyValidate from '../../../middlewares/verifyValidate';
const Router = express.Router();

Router.post(
  '/add',
  verifyPermission('payment-method', 'create'),
  verifyValidate(paymentMethodValidation),
  addPaymentMethodController,
);
Router.get('/all', getAllPaymentMethodController);
Router.get('/:id', getSinglePaymentMethodController);
Router.put(
  '/update/:id',
  verifyPermission('payment-method', 'update'),
  verifyValidate(updatePaymentMethodValidation),
  updatePaymentMethodController,
);
Router.delete(
  '/delete/:id',
  verifyPermission('payment-method', 'delete'),
  deletePaymentMethodController,
);

export const paymentMethodRoute = Router;
