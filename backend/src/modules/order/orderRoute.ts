import express from 'express';
import {
  addOrderController,
  deleteMultiOrderController,
  deleteOrderController,
  getAllOrdersController,
  getOrderByIdController,
  trackOrderController,
  updateOrderController,
  updateOrderStatusController,
} from './orderController';
import { verifyPermission } from '../../middlewares/verifyPermission';
const Router = express.Router();

Router.post('/add', addOrderController);
Router.get('/all', getAllOrdersController);
Router.get('/track', trackOrderController);
Router.get('/:id', getOrderByIdController);
Router.patch(
  '/update/:id',
  verifyPermission('order', 'update'),
  updateOrderController,
);
Router.patch(
  '/update/status/:id',
  verifyPermission('order', 'update'),
  updateOrderStatusController,
);
Router.delete(
  '/delete/multi',
  verifyPermission('order', 'delete'),
  deleteMultiOrderController,
);
Router.delete(
  '/delete/:id',
  verifyPermission('order', 'delete'),
  deleteOrderController,
);

export const orderRoute = Router;
