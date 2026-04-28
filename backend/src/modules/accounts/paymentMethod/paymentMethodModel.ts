import mongoose, { Schema } from 'mongoose';
import { IPaymentMethod, PaymentMethodType } from './paymentMethodInterface';

const PaymentMethodSchema = new Schema<IPaymentMethod>(
  {
    name: {
      type: String,
      required: true,
      unique: true,
    },
    type: {
      type: String,
      enum: [
        PaymentMethodType.cash,
        PaymentMethodType.bank,
        PaymentMethodType.mobileBanking,
      ],
      required: true,
    },
    accNumber: {
      type: String,
      trim: true,
      required: function () {
        return this.type !== PaymentMethodType.cash;
      },
    },
    accHolderName: {
      type: String,
      trim: true,
      required: function () {
        return this.type !== PaymentMethodType.cash;
      },
    },
    bankName: {
      type: String,
      trim: true,
    },
    branch: {
      type: String,
      trim: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    balance: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  },
);

export const PaymentMethod = mongoose.model<IPaymentMethod>(
  'PaymentMethod',
  PaymentMethodSchema,
);
