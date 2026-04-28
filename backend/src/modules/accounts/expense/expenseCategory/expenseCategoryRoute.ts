import express from 'express';
import {
  createExpenseCategoryController,
  deleteExpenseCategoryController,
  getAllExpenseCategoryController,
  getServiceByIdController,
  updateExpenseCategoryController,
} from './expenseCategoryController';
import {
  expenseCategoryValidation,
  updateExpenseCategoryValidation,
} from './expenseCategoryValidation';
import { verifyPermission } from '../../../../middlewares/verifyPermission';
import verifyValidate from '../../../../middlewares/verifyValidate';
const Router = express.Router();

Router.get(
  '/all',
  verifyPermission('expense-category', 'read'),
  getAllExpenseCategoryController,
);
Router.post(
  '/add',
  verifyPermission('expense-category', 'create'),
  verifyValidate(expenseCategoryValidation),
  createExpenseCategoryController,
);
Router.get(
  '/:id',
  verifyPermission('expense-category', 'read'),
  getServiceByIdController,
);
Router.put(
  '/update/:id',
  verifyPermission('expense-category', 'update'),
  verifyValidate(updateExpenseCategoryValidation),
  updateExpenseCategoryController,
);
Router.delete(
  '/delete/:id',
  verifyPermission('expense-category', 'delete'),
  deleteExpenseCategoryController,
);

export const expenseCategoryRoute = Router;
