import express from 'express';
const Router = express.Router();
import { verifyPermission } from '../../middlewares/verifyPermission';
import {
  addCourierConfigController,
  getCourierConfigController,
  updateCourierConfigController,
} from './courierConfigController';

Router.post(
  '/add',
  verifyPermission('courier-config', 'create'),
  addCourierConfigController,
);
Router.get('/', getCourierConfigController);
Router.patch(
  '/update/:id',
  verifyPermission('courier-config', 'update'),
  updateCourierConfigController,
);

export const courierConfigRoute = Router;
