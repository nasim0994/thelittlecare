import { z } from 'zod';

export const headlineValidation = z.object({
  title: z.string().min(1, 'Title is required'),
});

export const updateHeadlineValidation = headlineValidation.partial();
