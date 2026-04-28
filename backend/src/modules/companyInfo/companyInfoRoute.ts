import express from 'express';
const Router = express.Router();
import { verifyPermission } from '../../middlewares/verifyPermission';
import {
  addCompanyInfoController,
  getCompanyInfoController,
  updateCompanyInfoController,
} from './companyInfoController';

Router.post(
  '/add',
  verifyPermission('companyInfo', 'create'),
  addCompanyInfoController,
);
Router.get('/', getCompanyInfoController);
Router.patch(
  '/update/:id',
  verifyPermission('companyInfo', 'update'),
  updateCompanyInfoController,
);

export const companyInfoRoute = Router;
