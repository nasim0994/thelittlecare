import { model, Schema } from 'mongoose';
import { IManualPayment } from './manualPaymentInterface';

const manualPaymentSchema = new Schema<IManualPayment>({
  name: { type: String, required: true },
  instruction: { type: String, required: true },
});

export const ManualPayment = model<IManualPayment>(
  'ManualPayment',
  manualPaymentSchema,
);
