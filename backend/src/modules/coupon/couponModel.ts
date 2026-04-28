import { model, Schema } from 'mongoose';
import { ICoupon } from './couponInterface';

const couponSchema = new Schema<ICoupon>({
  code: { type: String, required: true, unique: true, uppercase: true },
  minimumShopping: { type: Number, required: true },
  discount: { type: Number, required: true },
  startDate: { type: String, required: true },
  endDate: { type: String },
  discountType: { type: String, enum: ['flat', 'percentage'], required: true },
  isActive: { type: Boolean, required: true, default: true },
});

export const Coupon = model<ICoupon>('Coupon', couponSchema);
