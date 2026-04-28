import express from 'express';
import {
  addFundTransferController,
  deleteFundTransferController,
  getAllFundTransferController,
  getSingleFundTransferController,
  updateFundTransferController,
} from './fundTransferController';
import {
  updateFundTransferValidation,
  fundTransferValidation,
} from './fundTransferValidation';
import { verifyPermission } from '../../../middlewares/verifyPermission';
import verifyValidate from '../../../middlewares/verifyValidate';
const Router = express.Router();

Router.post(
  '/add',
  verifyPermission('fund-transfer', 'create'),
  verifyValidate(fundTransferValidation),
  addFundTransferController,
);
Router.get('/all', getAllFundTransferController);
Router.get('/:id', getSingleFundTransferController);
Router.put(
  '/update/:id',
  verifyPermission('fund-transfer', 'update'),
  verifyValidate(updateFundTransferValidation),
  updateFundTransferController,
);
Router.delete(
  '/delete/:id',
  verifyPermission('fund-transfer', 'delete'),
  deleteFundTransferController,
);

export const fundTransferRoute = Router;
