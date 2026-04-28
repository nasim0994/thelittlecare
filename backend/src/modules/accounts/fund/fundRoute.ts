import express from 'express';
import {
  createFundController,
  deleteFundController,
  getAllFundController,
  getByIdFundController,
  updateFundController,
} from './fundController';
import { fundValidation, updateFundValidation } from './fundValidation';
import { verifyPermission } from '../../../middlewares/verifyPermission';
import verifyValidate from '../../../middlewares/verifyValidate';
const Router = express.Router();

Router.get('/all', verifyPermission('fund', 'read'), getAllFundController);
Router.post(
  '/add',
  verifyPermission('fund', 'create'),
  verifyValidate(fundValidation),
  createFundController,
);
Router.get('/:id', verifyPermission('fund', 'read'), getByIdFundController);
Router.put(
  '/update/:id',
  verifyPermission('fund', 'update'),
  verifyValidate(updateFundValidation),
  updateFundController,
);
Router.delete(
  '/delete/:id',
  verifyPermission('fund', 'delete'),
  deleteFundController,
);

export const fundRoute = Router;
