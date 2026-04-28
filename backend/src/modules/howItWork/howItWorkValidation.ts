import { z } from 'zod';

export const howItWorkValidation = z.object({
  title: z.string({ required_error: 'Title is required.' }),
  description: z.string({ required_error: 'Description is required.' }),
  order: z.number().min(1),
});

export const updateHowItWorkValidation = howItWorkValidation.partial();
