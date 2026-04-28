import mongoose, { Schema } from 'mongoose';
import { ITransaction } from './transactionInterface';

const transactionSchema = new Schema<ITransaction>(
  {
    date: {
      type: Date,
      required: true,
    },
    refModel: {
      type: String,
      enum: ['Expense', 'Income', 'Investment', 'Order', 'Purchase', 'Fund'],
      default: null,
    },
    refId: {
      type: Schema.Types.ObjectId,
      refPath: 'refModel',
      default: null,
    },
    paymentMethod: {
      type: Schema.Types.ObjectId,
      required: true,
      ref: 'PaymentMethod',
    },
    amount: {
      type: Number,
      required: true,
    },
    type: {
      type: String,
      required: true,
      enum: ['debit', 'credit'],
    },
    note: {
      type: String,
      default: null,
    },
  },
  {
    timestamps: true,
  },
);

export const Transaction = mongoose.model<ITransaction>(
  'Transaction',
  transactionSchema,
);
