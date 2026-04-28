import { z } from 'zod';
import { PaymentMethodType } from './paymentMethodInterface';

export const paymentMethodValidation = z.object({
  name: z.string({ required_error: 'Name is required.' }),
  type: z.enum(
    [
      PaymentMethodType.cash,
      PaymentMethodType.bank,
      PaymentMethodType.mobileBanking,
    ],
    {
      required_error: 'Type is required.',
      invalid_type_error: 'Type must be one of bank, mobileBanking, or cash.',
    },
  ),
  accNumber: z.string().optional(),
  accHolderName: z.string().optional(),
  bankName: z.string().optional(),
  routingNumber: z.string().optional(),
  branch: z.string().optional(),

  isActive: z.boolean().default(true),
  balance: z.number().default(0),
});

export const updatePaymentMethodValidation = paymentMethodValidation.partial();
