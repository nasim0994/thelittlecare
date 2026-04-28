import express from 'express';
import verifyValidate from '../../middlewares/verifyValidate';
import {
  createSMTPConfigController,
  getSMTPConfigController,
  updateSMTPConfigController,
} from './smtpConfigController';
import { smtpConfigValidation } from './smtpConfigValidation';
import { verifyPermission } from '../../middlewares/verifyPermission';
const Router = express.Router();

Router.get(
  '/',
  verifyPermission('smtp-config', 'read'),
  getSMTPConfigController,
);
Router.post(
  '/add',
  verifyPermission('smtp-config', 'create'),
  verifyValidate(smtpConfigValidation),
  createSMTPConfigController,
);
Router.patch(
  '/update/:id',
  verifyPermission('smtp-config', 'update'),
  updateSMTPConfigController,
);

export const smtpConfigRoute = Router;
