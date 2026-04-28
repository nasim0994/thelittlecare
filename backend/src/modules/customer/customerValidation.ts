import { z } from 'zod';

export const customerValidation = z.object({
  name: z.string().nonempty('Customer Name is required'),
  phone: z.string().nonempty('Customer Phone is required'),
  source: z.string().nonempty('Source is required'),
});

export const updateCustomerValidation = customerValidation.partial();
