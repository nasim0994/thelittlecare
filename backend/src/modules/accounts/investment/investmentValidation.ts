import { z } from 'zod';

export const investmentValidation = z.object({
  investBy: z.string().nonempty({ message: 'Invested by is required' }),
  amount: z.number().min(0, { message: 'Amount must be a positive number' }),
  date: z.string().nonempty({ message: 'Date is required' }),
  note: z.string().optional(),
  addedBy: z.string().nonempty({ message: 'Added by is required' }),
  paymentMethod: z.string().nonempty({ message: 'Payment method is required' }),
});

export const updateInvestmentValidation = investmentValidation.partial();
