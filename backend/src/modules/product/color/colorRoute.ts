import express from 'express';
const Router = express.Router();
import verifyValidate from '../../../middlewares/verifyValidate';
import { verifyPermission } from '../../../middlewares/verifyPermission';
import {
  addColorController,
  deleteColorController,
  getAllColorController,
  getSingleColorController,
  updateColorController,
} from './colorController';
import { colorValidation, updateColorValidation } from './colorValidation';

Router.post(
  '/add',
  verifyPermission('color', 'create'),
  verifyValidate(colorValidation),
  addColorController,
);
Router.get('/all', getAllColorController);
Router.get('/:id', getSingleColorController);
Router.patch(
  '/update/:id',
  verifyPermission('color', 'update'),
  verifyValidate(updateColorValidation),
  updateColorController,
);
Router.delete(
  '/delete/:id',
  verifyPermission('color', 'delete'),
  deleteColorController,
);

export const colorRoute = Router;
