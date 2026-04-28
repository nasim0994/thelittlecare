import { z } from 'zod';

export const supplierValidation = z.object({
  name: z.string({ required_error: 'Name is required.' }),
  storeName: z.string({ required_error: 'Store name is required.' }),
  email: z.string().email('Invalid email address').optional(),
  phone: z.string({ required_error: 'Phone number is required.' }),
  address: z.string({ required_error: 'Address is required.' }),
});

export const updateSupplierValidation = supplierValidation.partial();
