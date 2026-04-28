import mongoose, { Schema } from 'mongoose';
import { IFundTransfer } from './fundTransferInterface';

const fundTransferSchema = new Schema<IFundTransfer>(
  {
    date: {
      type: Date,
      required: true,
      default: Date.now(),
    },
    fromPaymentMethod: {
      type: Schema.Types.ObjectId,
      ref: 'PaymentMethod',
      required: true,
    },
    toPaymentMethod: {
      type: Schema.Types.ObjectId,
      ref: 'PaymentMethod',
      required: true,
    },
    amount: {
      type: Number,
      required: true,
    },
    note: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true,
  },
);

export const FundTransfer = mongoose.model<IFundTransfer>(
  'FundTransfer',
  fundTransferSchema,
);
