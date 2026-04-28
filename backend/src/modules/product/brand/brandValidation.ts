import { z } from 'zod';

export const brandValidation = z.object({
  name: z.string({ required_error: 'Name is required.' }),
});

export const updateBrandValidation = brandValidation.partial();
