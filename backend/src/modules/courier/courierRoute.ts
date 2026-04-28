import express from 'express';
const Router = express.Router();
import { verifyPermission } from '../../middlewares/verifyPermission';
import {
  sendPathaoController,
  sendSteadfastController,
} from './courierController';

Router.post(
  '/send-to-steadfast',
  verifyPermission('courier', 'create'),
  sendSteadfastController,
);
Router.post(
  '/send-to-pathao',
  verifyPermission('courier', 'create'),
  sendPathaoController,
);

export const courierRoute = Router;
