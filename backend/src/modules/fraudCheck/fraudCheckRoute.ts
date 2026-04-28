import express from 'express';
import verifyValidate from '../../middlewares/verifyValidate';
import {
  courierCheckByBdCourierController,
  createFraudCheckController,
  getFraudCheckController,
  updateFraudCheckController,
} from './fraudCheckController';
import { fraudCheckValidation } from './fraudCheckValidation';
import { verifyPermission } from '../../middlewares/verifyPermission';
const Router = express.Router();

Router.get(
  '/',
  verifyPermission('Fraud-check', 'read'),
  getFraudCheckController,
);
Router.post('/courier-check', courierCheckByBdCourierController);
Router.post(
  '/add',
  verifyPermission('fraud-check', 'create'),
  verifyValidate(fraudCheckValidation),
  createFraudCheckController,
);
Router.patch(
  '/update/:id',
  verifyPermission('Fraud-check', 'update'),
  updateFraudCheckController,
);

export const fraudCheckRoute = Router;
