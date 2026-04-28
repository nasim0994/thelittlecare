import express from 'express';
const Router = express.Router();
import verifyValidate from '../../middlewares/verifyValidate';
import { verifyPermission } from '../../middlewares/verifyPermission';
import {
  addFaqController,
  deleteFaqController,
  getAllFaqController,
  getSingleFaqController,
  updateFaqController,
} from './faqController';
import { faqValidation, updateFaqValidation } from './faqValidation';

Router.post(
  '/add',
  verifyPermission('faq', 'create'),
  verifyValidate(faqValidation),
  addFaqController,
);
Router.get('/all', getAllFaqController);
Router.get('/:id', getSingleFaqController);
Router.patch(
  '/update/:id',
  verifyPermission('faq', 'update'),
  verifyValidate(updateFaqValidation),
  updateFaqController,
);
Router.delete(
  '/delete/:id',
  verifyPermission('faq', 'delete'),
  deleteFaqController,
);

export const faqRoute = Router;
