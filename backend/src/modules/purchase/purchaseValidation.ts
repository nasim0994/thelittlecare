import { z } from 'zod';

export const purchaseValidation = z.object({
  supplier: z.string().nonempty('Vendor is required'),
  date: z
    .string()
    .nonempty('Date is required')
    .refine((date) => !isNaN(Date.parse(date)), {
      message: 'Invalid date format',
    }),
  products: z
    .array(
      z.object({
        product: z.string().nonempty('Product is required'),
        quantity: z
          .number()
          .min(1, 'Quantity must be at least 1')
          .nonnegative('Quantity cannot be negative'),
      }),
    )
    .nonempty('Products are required'),
});

export const updatePurchaseValidation = purchaseValidation.partial();
