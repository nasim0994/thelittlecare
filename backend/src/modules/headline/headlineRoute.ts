import express from 'express';
const Router = express.Router();
import verifyValidate from '../../middlewares/verifyValidate';
import { verifyPermission } from '../../middlewares/verifyPermission';
import {
  addHeadlineController,
  deleteHeadlineController,
  getAllHeadlineController,
  getSingleHeadlineController,
  updateHeadlineController,
} from './headlineController';
import {
  headlineValidation,
  updateHeadlineValidation,
} from './headlineValidation';

Router.post(
  '/add',
  verifyPermission('headline', 'create'),
  verifyValidate(headlineValidation),
  addHeadlineController,
);
Router.get('/all', getAllHeadlineController);
Router.get('/:id', getSingleHeadlineController);
Router.patch(
  '/update/:id',
  verifyPermission('headline', 'update'),
  verifyValidate(updateHeadlineValidation),
  updateHeadlineController,
);
Router.delete(
  '/delete/:id',
  verifyPermission('headline', 'delete'),
  deleteHeadlineController,
);

export const headlineRoute = Router;
