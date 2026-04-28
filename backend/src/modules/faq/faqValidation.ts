import { z } from 'zod';

export const faqValidation = z.object({
  question: z.string().min(1, 'Question is required'),
  ans: z.string().min(1, 'Answer is required'),
});

export const updateFaqValidation = faqValidation.partial();
