import express from 'express';
import {
  createIncomeController,
  deleteIncomeController,
  getAllIncomeController,
  getByIdIncomeController,
  updateIncomeController,
} from './incomeController';
import { incomeValidation, updateIncomeValidation } from './incomeValidation';
import { verifyPermission } from '../../../middlewares/verifyPermission';
import verifyValidate from '../../../middlewares/verifyValidate';
const Router = express.Router();

Router.get('/all', verifyPermission('income', 'read'), getAllIncomeController);
Router.post(
  '/add',
  verifyPermission('income', 'create'),
  verifyValidate(incomeValidation),
  createIncomeController,
);
Router.get('/:id', verifyPermission('income', 'read'), getByIdIncomeController);
Router.put(
  '/update/:id',
  verifyPermission('income', 'update'),
  verifyValidate(updateIncomeValidation),
  updateIncomeController,
);
Router.delete(
  '/delete/:id',
  verifyPermission('income', 'delete'),
  deleteIncomeController,
);

export const incomeRoute = Router;
