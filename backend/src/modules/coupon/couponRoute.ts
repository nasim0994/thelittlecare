import express from 'express';
const Router = express.Router();
import verifyValidate from '../../middlewares/verifyValidate';
import { verifyPermission } from '../../middlewares/verifyPermission';
import {
  addCouponController,
  applyCouponController,
  // checkCouponController,
  deleteCouponController,
  getAllCouponController,
  getSingleCouponController,
  updateCouponController,
} from './couponController';
import { couponValidation, updateCouponValidation } from './couponValidation';

Router.post(
  '/add',
  verifyPermission('coupon', 'create'),
  verifyValidate(couponValidation),
  addCouponController,
);
Router.post('/apply', applyCouponController);
// Router.get('/check', checkCouponController);
Router.get('/all', getAllCouponController);
Router.get('/:id', getSingleCouponController);
Router.patch(
  '/update/:id',
  verifyPermission('coupon', 'update'),
  verifyValidate(updateCouponValidation),
  updateCouponController,
);
Router.delete(
  '/delete/:id',
  verifyPermission('coupon', 'delete'),
  deleteCouponController,
);

export const couponRoute = Router;
