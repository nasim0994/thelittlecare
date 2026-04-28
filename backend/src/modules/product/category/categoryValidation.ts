import { z } from 'zod';

export const categoryValidation = z.object({
  name: z.string({ required_error: 'Name is required.' }),
  order: z.number().min(1),
});

export const updateCategoryValidation = categoryValidation.partial();
