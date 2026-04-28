import { z } from 'zod';

export const colorValidation = z.object({
  name: z.string().min(2).max(100),
  code: z.string().min(2).max(100),
});

export const updateColorValidation = colorValidation.partial();
