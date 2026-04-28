import express from 'express';
const Router = express.Router();
import verifyValidate from '../../../middlewares/verifyValidate';
import { verifyPermission } from '../../../middlewares/verifyPermission';
import {
  addSubCategoryController,
  deleteSubCategoryController,
  getAllSubCategoryController,
  getSingleSubCategoryController,
  updateSubCategoryController,
} from './subCategoryController';
import {
  subCategoryValidation,
  updateSubCategoryValidation,
} from './subCategoryValidation';

Router.post(
  '/add',
  verifyPermission('faq', 'create'),
  verifyValidate(subCategoryValidation),
  addSubCategoryController,
);
Router.get('/all', getAllSubCategoryController);
Router.get('/:id', getSingleSubCategoryController);
Router.patch(
  '/update/:id',
  verifyPermission('faq', 'update'),
  verifyValidate(updateSubCategoryValidation),
  updateSubCategoryController,
);
Router.delete(
  '/delete/:id',
  verifyPermission('faq', 'delete'),
  deleteSubCategoryController,
);

export const subCategoryRoute = Router;
