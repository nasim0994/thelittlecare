import express from 'express';
const Router = express.Router();
import verifyValidate from '../../middlewares/verifyValidate';
import { verifyPermission } from '../../middlewares/verifyPermission';
import {
  addFlashSaleController,
  deleteFlashSaleController,
  getAllFlashSaleController,
  getSingleFlashSaleController,
  toggleFlashSaleController,
  updateFlashSaleController,
} from './flashSaleController';
import {
  flashSaleValidation,
  updateFlashSaleValidation,
} from './flashSaleValidation';

Router.post(
  '/add',
  verifyPermission('flash-sale', 'create'),
  verifyValidate(flashSaleValidation),
  addFlashSaleController,
);
Router.get('/all', getAllFlashSaleController);
Router.get('/:id', getSingleFlashSaleController);
Router.patch(
  '/update/:id',
  verifyPermission('flash-sale', 'update'),
  verifyValidate(updateFlashSaleValidation),
  updateFlashSaleController,
);
Router.patch(
  '/toggle/:id',
  verifyPermission('flash-sale', 'update'),
  toggleFlashSaleController,
);
Router.delete(
  '/delete/:id',
  verifyPermission('flash-sale', 'delete'),
  deleteFlashSaleController,
);

export const flashSaleRoute = Router;
