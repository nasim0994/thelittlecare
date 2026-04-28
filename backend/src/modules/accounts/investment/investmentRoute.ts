import express from 'express';
import {
  createInvestmentController,
  deleteInvestmentController,
  getAllInvestmentController,
  getByIdInvestmentController,
  updateInvestmentController,
} from './investmentController';
import {
  investmentValidation,
  updateInvestmentValidation,
} from './investmentValidation';
import { verifyPermission } from '../../../middlewares/verifyPermission';
import verifyValidate from '../../../middlewares/verifyValidate';
const Router = express.Router();

Router.get(
  '/all',
  verifyPermission('investment', 'read'),
  getAllInvestmentController,
);
Router.post(
  '/add',
  verifyPermission('investment', 'create'),
  verifyValidate(investmentValidation),
  createInvestmentController,
);
Router.get(
  '/:id',
  verifyPermission('investment', 'read'),
  getByIdInvestmentController,
);
Router.put(
  '/update/:id',
  verifyPermission('investment', 'update'),
  verifyValidate(updateInvestmentValidation),
  updateInvestmentController,
);
Router.delete(
  '/delete/:id',
  verifyPermission('investment', 'delete'),
  deleteInvestmentController,
);

export const investmentRoute = Router;
