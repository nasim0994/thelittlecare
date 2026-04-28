import { model, Schema } from 'mongoose';
import { IOrder } from './orderInterface';

const orderSchema = new Schema<IOrder>(
  {
    date: { type: Date, default: Date.now },
    customer: {
      type: Schema.Types.ObjectId,
      ref: 'Customer',
      required: true,
    },
    shippingInfo: {
      address: { type: String, required: true },
      note: { type: String },
    },
    invoiceNumber: { type: String, required: true, unique: true },
    totalPrice: { type: Number, required: true },
    shippingCharge: { type: Number, required: true },
    products: [
      {
        productId: {
          type: Schema.Types.ObjectId,
          ref: 'Product',
          required: true,
        },
        price: { type: Number, required: true },
        discount: { type: Number },
        quantity: { type: Number, required: true },
        sku: { type: String },
      },
    ],
    status: {
      type: String,
      default: 'pending',
      required: true,
    },
    isPaid: { type: Boolean, default: false },
    paymentMethod: { type: String },
    transactionId: { type: String },
    posDiscount: { type: Number, default: 0 },
    couponCode: { type: String },
    couponDiscount: { type: Number, default: 0 },
    orderType: { type: String, required: true, enum: ['pos', 'e-commerce'] },
    tracking_code: { type: String },
    courierBy: { type: String },
    myShippingCost: { type: Number },
    posPayments: [
      {
        method: { type: Schema.Types.ObjectId, ref: 'PaymentMethod' },
        amount: { type: Number },
      },
    ],
    dueAmount: { type: Number },
  },
  { timestamps: true },
);

export const Order = model<IOrder>('Order', orderSchema);
