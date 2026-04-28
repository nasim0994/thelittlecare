import { z } from 'zod';

export const fundTransferValidation = z.object({
  fromPaymentMethod: z.string().length(24, 'Invalid payment method ID'),
  toPaymentMethod: z.string().length(24, 'Invalid payment method ID'),
  amount: z.number().positive('Amount must be a positive number'),
});

export const updateFundTransferValidation = fundTransferValidation.partial();
