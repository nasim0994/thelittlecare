import express, { NextFunction, Request, Response } from 'express';
import verifyValidate from '../../middlewares/verifyValidate';
import { verifyPermission } from '../../middlewares/verifyPermission';
import { customerValidation } from './customerValidation';
import {
  addCustomerController,
  deleteCustomerController,
  getAllCustomerController,
  getByIdCustomerController,
  loginCustomerController,
  registerCustomerController,
  updateCustomerController,
  updateCustomerPasswordController,
  updateCustomerProfileController,
} from './customerController';
import { customerAuth } from '../../middlewares/customerAuth';
import { fileUploader } from '../../utils/fileUploader';
const Router = express.Router();
const upload = fileUploader('customer').single('image');

Router.post(
  '/add',
  verifyPermission('customer', 'create'),
  verifyValidate(customerValidation),
  addCustomerController,
);
Router.post('/register', registerCustomerController);
Router.post('/login', loginCustomerController);
Router.get(
  '/all',
  verifyPermission('customer', 'read'),
  getAllCustomerController,
);
Router.get('/:id', getByIdCustomerController);
Router.patch(
  '/update/:id',
  verifyValidate(customerValidation),
  updateCustomerController,
);
Router.patch(
  '/update-profile/:id',
  upload,
  (req: Request, res: Response, next: NextFunction) => {
    req.body = req.body.data && JSON.parse(req.body.data);
    next();
  },
  updateCustomerProfileController,
);
Router.patch('/update-password/:id', updateCustomerPasswordController);
Router.delete(
  '/delete/:id',
  verifyPermission('customer', 'delete'),
  deleteCustomerController,
);

export const customerRoute = Router;
