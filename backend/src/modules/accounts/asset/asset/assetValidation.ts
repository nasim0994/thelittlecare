import { z } from 'zod';

export const assetValidation = z.object({
  name: z.string().nonempty({ message: 'Asset name is required' }),
  amount: z.number().min(0, { message: 'Amount must be a positive number' }),
  category: z.string().nonempty({ message: 'Category is required' }),
  date: z.string().nonempty({ message: 'Date is required' }),
  note: z.string().optional(),
  quantity: z.number().min(1, { message: 'Quantity must be at least 1' }),
  addedBy: z.string().nonempty({ message: 'Added by is required' }),
});

export const updateAssetValidation = assetValidation.partial();
