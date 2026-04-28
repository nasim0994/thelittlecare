import { z } from 'zod';

export const shippingConfigValidation = z.object({
  area: z.string().min(2).max(100),
  time: z.string().min(2).max(100),
  charge: z.number().min(0),
});

export const updateShippingConfigValidation =
  shippingConfigValidation.partial();
