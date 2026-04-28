import { z } from 'zod';

export const smsConfigValidation = z.object({
  apiKey: z.string().nonempty('API Key is required'),
  userName: z.string().nonempty('User Name is required'),
  senderId: z.string().nonempty('Sender ID is required'),
});

export const updateSMSConfigValidation = smsConfigValidation.partial();
