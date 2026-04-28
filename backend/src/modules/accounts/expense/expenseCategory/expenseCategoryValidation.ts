import { z } from 'zod';

export const expenseCategoryValidation = z.object({
  name: z.string().min(1, { message: 'Name is required' }),
});

export const updateExpenseCategoryValidation =
  expenseCategoryValidation.partial();
