import express from 'express';
const Router = express.Router();
import { verifyPermission } from '../../middlewares/verifyPermission';
import {
  addAboutController,
  getAboutController,
  updateAboutController,
} from './aboutController';

Router.post('/add', verifyPermission('about', 'create'), addAboutController);
Router.get('/', getAboutController);
Router.patch(
  '/update/:id',
  verifyPermission('about', 'update'),
  updateAboutController,
);

export const aboutRoute = Router;
