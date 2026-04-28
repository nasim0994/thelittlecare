import { z } from 'zod';

export const manualPaymentHistoryValidation = z.object({
  accountNumber: z.string().min(1, 'Account Number is required'),
  transactionId: z.string().min(1, 'Transaction Id is required'),
});

export const updateManualPaymentHistoryValidation =
  manualPaymentHistoryValidation.partial();
