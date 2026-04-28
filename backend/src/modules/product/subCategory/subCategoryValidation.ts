import { z } from 'zod';

export const subCategoryValidation = z.object({
  name: z.string().min(2).max(100),
  category: z.string({ required_error: 'Category is required!' }),
});

export const updateSubCategoryValidation = subCategoryValidation.partial();
