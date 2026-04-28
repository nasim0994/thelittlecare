import express from 'express';
import {
  addTransactionController,
  deleteTransactionController,
  getAllTransactionController,
  getSingleTransactionController,
  updateTransactionController,
} from './transactionController';
import {
  updateTransactionValidation,
  transactionValidation,
} from './transactionValidation';
import { verifyPermission } from '../../../middlewares/verifyPermission';
import verifyValidate from '../../../middlewares/verifyValidate';
const Router = express.Router();

Router.post(
  '/add',
  verifyPermission('transaction', 'create'),
  verifyValidate(transactionValidation),
  addTransactionController,
);
Router.get('/all', getAllTransactionController);
Router.get('/:id', getSingleTransactionController);
Router.put(
  '/update/:id',
  verifyPermission('transaction', 'update'),
  verifyValidate(updateTransactionValidation),
  updateTransactionController,
);
Router.delete(
  '/delete/:id',
  verifyPermission('transaction', 'delete'),
  deleteTransactionController,
);

export const transactionRoute = Router;
