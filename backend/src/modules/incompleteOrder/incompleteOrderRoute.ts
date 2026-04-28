import express from 'express';
const Router = express.Router();
import verifyValidate from '../../middlewares/verifyValidate';
import { verifyPermission } from '../../middlewares/verifyPermission';
import {
  addIncompleteOrderController,
  deleteIncompleteOrderController,
  deleteMultiIncompleteOrderController,
  getAllIncompleteOrderController,
  getSingleIncompleteOrderController,
  updateIncompleteOrderController,
} from './incompleteOrderController';
import { updateIncompleteOrderValidation } from './incompleteOrderValidation';

Router.post('/add', addIncompleteOrderController);
Router.get('/all', getAllIncompleteOrderController);
Router.get('/:id', getSingleIncompleteOrderController);
Router.patch(
  '/update/:id',
  verifyPermission('incompleteOrder', 'update'),
  verifyValidate(updateIncompleteOrderValidation),
  updateIncompleteOrderController,
);
Router.delete(
  '/delete/multi',
  verifyPermission('incompleteOrder', 'delete'),
  deleteMultiIncompleteOrderController,
);
Router.delete(
  '/delete/:id',
  verifyPermission('incompleteOrder', 'delete'),
  deleteIncompleteOrderController,
);

export const incompleteOrderRoute = Router;
