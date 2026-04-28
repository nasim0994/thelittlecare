import express from 'express';
const Router = express.Router();
import verifyValidate from '../../../middlewares/verifyValidate';
import { verifyPermission } from '../../../middlewares/verifyPermission';
import {
  addSubSubCategoryController,
  deleteSubSubCategoryController,
  getAllSubSubCategoryController,
  getSingleSubSubCategoryController,
  updateSubSubCategoryController,
} from './subSubCategoryController';
import {
  subSubCategoryValidation,
  updateSubSubCategoryValidation,
} from './subSubCategoryValidation';

Router.post(
  '/add',
  verifyPermission('faq', 'create'),
  verifyValidate(subSubCategoryValidation),
  addSubSubCategoryController,
);
Router.get('/all', getAllSubSubCategoryController);
Router.get('/:id', getSingleSubSubCategoryController);
Router.patch(
  '/update/:id',
  verifyPermission('faq', 'update'),
  verifyValidate(updateSubSubCategoryValidation),
  updateSubSubCategoryController,
);
Router.delete(
  '/delete/:id',
  verifyPermission('faq', 'delete'),
  deleteSubSubCategoryController,
);

export const subSubCategoryRoute = Router;
