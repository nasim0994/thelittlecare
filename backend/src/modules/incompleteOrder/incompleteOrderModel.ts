import { model, Schema } from 'mongoose';
import { IIncompleteOrder } from './incompleteOrderInterface';

const incompleteOrderSchema = new Schema<IIncompleteOrder>({
  date: { type: Date, default: Date.now, required: true },
  customer: {
    name: { type: String, required: true },
    phone: { type: String, required: true },
    address: { type: String },
  },
  products: [
    {
      productId: {
        type: Schema.Types.ObjectId,
        ref: 'Product',
        required: true,
      },
      quantity: { type: Number, required: true },
      price: { type: Number, required: true },
      discount: { type: Number },
      sku: { type: String },
    },
  ],
});

export const IncompleteOrder = model<IIncompleteOrder>(
  'IncompleteOrder',
  incompleteOrderSchema,
);
