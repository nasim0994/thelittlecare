import { z } from 'zod';

export const transactionValidation = z.object({
  date: z.string().refine((date) => !isNaN(Date.parse(date)), {
    message: 'Invalid date format',
  }),
  refModel: z.enum(['Expense', 'Income', 'Investment', 'Order']),
  refId: z.string().length(24, 'Invalid reference ID'),
  paymentMethod: z.string().length(24, 'Invalid payment method ID'),
  amount: z.number().positive('Amount must be a positive number'),
  type: z.enum(['debit', 'credit']),
});

export const updateTransactionValidation = transactionValidation.partial();
