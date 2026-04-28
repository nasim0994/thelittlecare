import { z } from 'zod';

export const featureValidation = z.object({
  title: z.string({ required_error: 'Title is required.' }),
  order: z.number().min(1),
});

export const updateFeatureValidation = featureValidation.partial();
