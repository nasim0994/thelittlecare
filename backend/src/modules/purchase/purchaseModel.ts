import mongoose, { Schema } from 'mongoose';
import { IPurchase } from './purchaseInterface';
import AppError from '../../errors/AppError';
import httpStatus from 'http-status';
import { PurchaseReturn } from '../purchaseReturn/purchaseReturnModel';

const itemSchema = new Schema({
  product: {
    type: Schema.Types.ObjectId,
    ref: 'Product',
    required: true,
  },
  quantity: {
    type: Number,
    required: true,
  },
  purchasePrice: { type: Number, required: true },
  sku: { type: String },
});

const purchaseSchema = new Schema<IPurchase>(
  {
    date: { type: Date, required: true },
    invoice: { type: Number, required: true, unique: true },
    supplier: { type: Schema.Types.ObjectId, ref: 'Supplier', required: true },
    products: { type: [itemSchema], required: true },
    totalAmount: { type: Number, required: true },
    vat: { type: Number, default: 0 },
    vatType: {
      type: String,
      enum: ['percentage', 'fixed'],
      default: 'percentage',
    },
    discount: { type: Number, default: 0 },
    discountType: {
      type: String,
      enum: ['percentage', 'fixed'],
      default: 'percentage',
    },
    paidAmount: { type: Number, required: true },
    dueAmount: { type: Number, required: true },
    notes: { type: String },
    paymentMethod: {
      type: Schema.Types.ObjectId,
      ref: 'PaymentMethod',
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

purchaseSchema.pre('findOneAndDelete', async function (next) {
  const purchase = await this.model.findOne(this.getQuery());

  // Product association check
  const purchaseCount = await PurchaseReturn.countDocuments({
    purchase: purchase._id,
  });

  if (purchaseCount > 0) {
    const error = new AppError(
      httpStatus.BAD_REQUEST,
      'Cannot delete purchase with associated purchases return',
    );

    return next(error);
  }

  next();
});

export const Purchase = mongoose.model<IPurchase>('Purchase', purchaseSchema);
