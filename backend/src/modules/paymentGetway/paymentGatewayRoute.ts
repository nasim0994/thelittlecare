import express from 'express';
const Router = express.Router();
import { verifyPermission } from '../../middlewares/verifyPermission';
import {
  addPaymentGatewayController,
  getPaymentGatewayController,
  updatePaymentGatewayController,
} from './paymentGatewayController';

Router.post(
  '/add',
  verifyPermission('paymentGateway', 'create'),
  addPaymentGatewayController,
);
Router.get('/', getPaymentGatewayController);
Router.patch(
  '/update/:id',
  verifyPermission('paymentGateway', 'update'),
  updatePaymentGatewayController,
);

export const paymentGatewayRoute = Router;
