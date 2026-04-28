import { z } from 'zod';

export const couponValidation = z.object({
  code: z.string().min(1, 'Code is required'),
  minimumShopping: z
    .number()
    .min(0, 'Minimum shopping amount must be positive'),
  discount: z.number().min(0, 'Discount must be positive'),
  startDate: z.string().min(1, 'Start date is required'),
  endDate: z.string().optional(),
  discountType: z.enum(['flat', 'percentage'], {
    required_error: 'Discount type is required',
  }),
  isActive: z.boolean().optional(),
});

export const updateCouponValidation = couponValidation.partial();
