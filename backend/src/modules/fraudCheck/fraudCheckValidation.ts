import { z } from 'zod';

export const fraudCheckValidation = z.object({
  apiKey: z.string().nonempty('API Key is required'),
});

export const updateFraudCheckValidation = fraudCheckValidation.partial();
