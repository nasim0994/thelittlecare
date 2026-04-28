import mongoose, { Schema } from 'mongoose';
import { IPurchaseReturn } from './purchaseReturnInterface';

const ItemSchema = new Schema({
  product: {
    type: Schema.Types.ObjectId,
    ref: 'Product',
    required: true,
  },
  quantity: {
    type: Number,
    required: true,
  },
  returnRate: {
    type: Number,
    required: true,
  },
});

const purchaseReturnSchema = new Schema<IPurchaseReturn>(
  {
    supplier: {
      type: Schema.Types.ObjectId,
      ref: 'Supplier',
      required: true,
    },
    purchase: {
      type: Schema.Types.ObjectId,
      ref: 'Purchase',
      required: true,
    },
    products: [ItemSchema],
    totalAmount: {
      type: Number,
      required: true,
    },
    reason: {
      type: String,
    },
  },
  {
    timestamps: true,
  },
);

export const PurchaseReturn = mongoose.model<IPurchaseReturn>(
  'PurchaseReturn',
  purchaseReturnSchema,
);
