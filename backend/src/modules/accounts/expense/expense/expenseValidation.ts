import { z } from 'zod';

export const expenseValidation = z.object({
  amount: z.number().min(0, { message: 'Amount must be a positive number' }),
  category: z.string().nonempty({ message: 'Category is required' }),
  date: z.string().nonempty({ message: 'Date is required' }),
  note: z.string().optional(),
  addedBy: z.string().nonempty({ message: 'Added by is required' }),
  approvedBy: z.string().nonempty({ message: 'Approved by is required' }),
  paymentMethod: z.string().nonempty({ message: 'Payment method is required' }),
});

export const updateExpenseValidation = expenseValidation.partial();
