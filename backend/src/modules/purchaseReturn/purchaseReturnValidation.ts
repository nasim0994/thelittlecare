import { z } from 'zod';

export const purchaseReturnValidation = z.object({
  supplier: z.string().nonempty('Supplier is required'),
  purchase: z.string().nonempty('Purchase is required'),
  products: z
    .array(
      z.object({
        product: z.string().nonempty('Product is required'),
        quantity: z
          .number()
          .min(1, 'Quantity must be at least 1')
          .nonnegative('Quantity cannot be negative'),
        returnRate: z
          .number()
          .min(0, 'Return rate must be a positive number')
          .nonnegative('Return rate cannot be negative'),
      }),
    )
    .nonempty('Products are required'),
});

export const updatePurchaseReturnValidation =
  purchaseReturnValidation.partial();
