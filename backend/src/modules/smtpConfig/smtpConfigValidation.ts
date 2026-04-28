import { z } from 'zod';

export const smtpConfigValidation = z.object({
  host: z.string().min(1, 'Host is required'),
  port: z.number().min(1, 'Port is required'),
  user: z.string().min(1, 'User is required'),
  pass: z.string().min(1, 'Pass is required'),
});

export const updateSmtpConfigValidation = smtpConfigValidation.partial();
