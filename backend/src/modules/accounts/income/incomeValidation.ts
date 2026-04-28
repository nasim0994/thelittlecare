import { z } from 'zod';

export const incomeValidation = z.object({
  date: z.string().nonempty({ message: 'Date is required' }),
  amount: z.number().min(0, { message: 'Amount must be a positive number' }),
  note: z.string().optional(),
  source: z.string().nonempty({ message: 'Source is required' }),
  addedBy: z.string().nonempty({ message: 'Added by is required' }),
  paymentMethod: z.string().nonempty({ message: 'Payment method is required' }),
});

export const updateIncomeValidation = incomeValidation.partial();
