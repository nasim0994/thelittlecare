import { z } from 'zod';

export const subSubCategoryValidation = z.object({
  name: z.string().min(2).max(100),
  category: z.string({ required_error: 'Category is required!' }),
  subCategory: z.string({ required_error: 'SubCategory is required!' }),
});

export const updateSubSubCategoryValidation =
  subSubCategoryValidation.partial();
