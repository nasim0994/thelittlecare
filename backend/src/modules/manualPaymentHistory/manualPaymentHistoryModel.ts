import { model, Schema } from 'mongoose';
import { IManualPaymentHistory } from './manualPaymentHistoryInterface';

const manualPaymentHistorySchema = new Schema<IManualPaymentHistory>({
  date: {
    type: Date,
    required: true,
    default: Date.now,
  },
  order: {
    type: Schema.Types.ObjectId,
    ref: 'Order',
    required: true,
  },
  accountNumber: { type: String, required: true },
  transactionId: { type: String, required: true },
  paymentMethod: { type: String, required: true },
  status: {
    type: String,
    required: true,
    default: 'pending',
  },
});

export const ManualPaymentHistory = model<IManualPaymentHistory>(
  'ManualPaymentHistory',
  manualPaymentHistorySchema,
);
