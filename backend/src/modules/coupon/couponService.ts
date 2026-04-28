import httpStatus from 'http-status';
import AppError from '../../errors/AppError';
import { ICoupon } from './couponInterface';
import { Coupon } from './couponModel';

export const addCouponService = async (data: ICoupon) => {
  const result = await Coupon.create(data);
  return result;
};

export const applyCouponService = async (data: {
  coupon: string;
  totalShopping: number | string;
}) => {
  const { coupon, totalShopping } = data;

  const isExist = await Coupon.findOne({ code: coupon });
  if (!isExist) throw new AppError(httpStatus.NOT_FOUND, 'Coupon not found !');
  if (!isExist?.isActive)
    throw new AppError(httpStatus.BAD_REQUEST, 'Coupon is not active !');

  if (Number(totalShopping) < Number(isExist?.minimumShopping)) {
    throw new AppError(
      httpStatus.BAD_REQUEST,
      `Minimum shopping amount is ${isExist?.minimumShopping}`,
    );
  }

  const couponStartDate = new Date(`${isExist.startDate}`);
  const couponEndDate = new Date(`${isExist.endDate}`);
  const currentDate = new Date();

  if (currentDate < couponStartDate) {
    throw new AppError(httpStatus.BAD_REQUEST, 'Coupon is not yet valid !');
  }
  if (currentDate > couponEndDate) {
    throw new AppError(httpStatus.BAD_REQUEST, 'Coupon has expired !');
  }

  return isExist;
};

export const getAllCouponService = async () => {
  const result = await Coupon.find({});
  return result;
};

export const getSingleCouponService = async (id: string) => {
  const result = await Coupon.findById(id);
  return result;
};

export const updateCouponService = async (id: string, data: ICoupon) => {
  const isExist = await Coupon.findById(id);
  if (!isExist) throw new AppError(httpStatus.NOT_FOUND, 'Coupon not found !');

  const result = await Coupon.findByIdAndUpdate(id, data, { new: true });
  return result;
};

export const deleteCouponService = async (id: string) => {
  const isExist = await Coupon.findById(id);
  if (!isExist) throw new AppError(httpStatus.NOT_FOUND, 'Coupon not found !');

  await Coupon.findByIdAndDelete(id);
  return true;
};
