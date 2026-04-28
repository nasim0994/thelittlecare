import express from 'express';
import {
  addSupplierController,
  deleteSupplierController,
  getAllSupplierController,
  getSingleSupplierController,
  updateSupplierController,
} from './supplierController';
import {
  updateSupplierValidation,
  supplierValidation,
} from './supplierValidation';
import verifyValidate from '../../middlewares/verifyValidate';
import { verifyPermission } from '../../middlewares/verifyPermission';
const Router = express.Router();

Router.post(
  '/add',
  verifyPermission('supplier', 'create'),
  verifyValidate(supplierValidation),
  addSupplierController,
);
Router.get('/all', getAllSupplierController);
Router.get('/:id', getSingleSupplierController);
Router.put(
  '/update/:id',
  verifyPermission('supplier', 'update'),
  verifyValidate(updateSupplierValidation),
  updateSupplierController,
);
Router.delete(
  '/delete/:id',
  verifyPermission('supplier', 'delete'),
  deleteSupplierController,
);

export const supplierRoute = Router;
