import express from 'express';
import {
  createExpenseController,
  deleteExpenseController,
  getAllExpenseController,
  getExpenseByIdController,
  updateExpenseController,
} from './expenseController';
import {
  expenseValidation,
  updateExpenseValidation,
} from './expenseValidation';
import { verifyPermission } from '../../../../middlewares/verifyPermission';
import verifyValidate from '../../../../middlewares/verifyValidate';
const Router = express.Router();

Router.get(
  '/all',
  verifyPermission('expense', 'read'),
  getAllExpenseController,
);
Router.post(
  '/add',
  verifyPermission('expense', 'create'),
  verifyValidate(expenseValidation),
  createExpenseController,
);
Router.get(
  '/:id',
  verifyPermission('expense', 'read'),
  getExpenseByIdController,
);
Router.put(
  '/update/:id',
  verifyPermission('expense', 'update'),
  verifyValidate(updateExpenseValidation),
  updateExpenseController,
);
Router.delete(
  '/delete/:id',
  verifyPermission('expense', 'delete'),
  deleteExpenseController,
);

export const expenseRoute = Router;
