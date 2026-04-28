import { z } from 'zod';

export const manualPaymentValidation = z.object({
  name: z.string().min(1, 'Name is required'),
  instruction: z.string().min(1, 'Instruction is required'),
});

export const updateManualPaymentValidation = manualPaymentValidation.partial();
