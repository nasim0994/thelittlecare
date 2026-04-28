import { z } from 'zod';

export const tagsValidation = z.object({
  name: z.string().min(2).max(100),
});

export const updateTagsValidation = tagsValidation.partial();
