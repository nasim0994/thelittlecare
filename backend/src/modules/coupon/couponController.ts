import { catchAsync } from '../../utils/catchAsync';
import {
  addCouponService,
  applyCouponService,
  deleteCouponService,
  getAllCouponService,
  getSingleCouponService,
  updateCouponService,
} from './couponService';

export const addCouponController = catchAsync(async (req, res) => {
  const result = await addCouponService(req.body);

  res.status(200).json({
    success: true,
    message: 'Coupon add successfully',
    data: result,
  });
});

export const applyCouponController = catchAsync(async (req, res) => {
  const result = await applyCouponService(req.body);

  res.status(200).json({
    success: true,
    message: 'Coupon applied successfully',
    data: result,
  });
});

// export const checkCouponController = catchAsync(async (req, res) => {
//   const result = await applyCouponService(req.query);

//   res.status(200).json({
//     success: true,
//     message: 'Coupon applied successfully',
//     data: result,
//   });
// });

export const getAllCouponController = catchAsync(async (req, res) => {
  const result = await getAllCouponService();

  res.status(200).json({
    success: true,
    message: 'Coupons get successfully',
    data: result,
  });
});

export const getSingleCouponController = catchAsync(async (req, res) => {
  const { id } = req.params;
  const result = await getSingleCouponService(id);

  res.status(200).json({
    success: true,
    message: 'Coupon get successfully',
    data: result,
  });
});

export const updateCouponController = catchAsync(async (req, res) => {
  const id = req.params.id;

  const result = await updateCouponService(id, req.body);

  res.status(200).json({
    success: true,
    message: 'Coupon update successfully',
    data: result,
  });
});

export const deleteCouponController = catchAsync(async (req, res) => {
  const { id } = req.params;
  await deleteCouponService(id);

  res.status(200).json({
    success: true,
    message: 'Coupon delete successfully',
  });
});
