import { z } from 'zod';

export const flashSaleValidation = z.object({
  title: z.string().min(3).max(100),
  startDate: z.string(),
  endDate: z.string(),
  products: z.array(
    z.object({
      product: z.string(),
      discount: z.number().min(0),
      discountType: z.enum(['flat', 'percentage']),
    }),
  ),
  isActive: z.boolean().default(false),
});

export const updateFlashSaleValidation = flashSaleValidation.partial();
