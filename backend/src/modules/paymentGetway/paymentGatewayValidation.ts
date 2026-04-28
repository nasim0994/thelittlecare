import { z } from 'zod';

export const paymentGatewayValidation = z.object({
  title: z.string({ required_error: 'Title is required.' }),
  subTitle: z.string({ required_error: 'SubTitle is required.' }),
  description: z.string({ required_error: 'Description is required.' }),
});

export const updatePaymentGatewayValidation =
  paymentGatewayValidation.partial();
