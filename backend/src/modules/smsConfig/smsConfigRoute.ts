import express from 'express';
import verifyValidate from '../../middlewares/verifyValidate';
import {
  createSMSConfigController,
  getSMSConfigController,
  updateSMSConfigController,
} from './smsConfigController';
import { smsConfigValidation } from './smsConfigValidation';
import { verifyPermission } from '../../middlewares/verifyPermission';
const Router = express.Router();

Router.get('/', verifyPermission('sms-config', 'read'), getSMSConfigController);
Router.post(
  '/add',
  verifyPermission('sms-config', 'create'),
  verifyValidate(smsConfigValidation),
  createSMSConfigController,
);
Router.patch(
  '/update/:id',
  verifyPermission('sms-config', 'update'),
  updateSMSConfigController,
);

export const smsConfigRoute = Router;
