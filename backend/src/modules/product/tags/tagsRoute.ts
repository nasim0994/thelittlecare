import express from 'express';
const Router = express.Router();
import verifyValidate from '../../../middlewares/verifyValidate';
import { verifyPermission } from '../../../middlewares/verifyPermission';
import {
  addTagsController,
  deleteTagsController,
  getAllTagsController,
  getSingleTagsController,
  updateTagsController,
} from './tagsController';
import { tagsValidation, updateTagsValidation } from './tagsValidation';

Router.post(
  '/add',
  verifyPermission('tags', 'create'),
  verifyValidate(tagsValidation),
  addTagsController,
);
Router.get('/all', getAllTagsController);
Router.get('/:id', getSingleTagsController);
Router.patch(
  '/update/:id',
  verifyPermission('tags', 'update'),
  verifyValidate(updateTagsValidation),
  updateTagsController,
);
Router.delete(
  '/delete/:id',
  verifyPermission('tags', 'delete'),
  deleteTagsController,
);

export const tagsRoute = Router;
