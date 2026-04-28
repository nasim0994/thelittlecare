import mongoose, { Schema } from 'mongoose';
import { Purchase } from '../purchase/purchaseModel';
import AppError from '../../errors/AppError';
import httpStatus from 'http-status';
import { ISupplier } from './supplierInterface';

const supplierSchema = new Schema<ISupplier>(
  {
    name: {
      type: String,
      required: true,
    },
    storeName: {
      type: String,
      required: true,
      unique: true,
    },
    email: {
      type: String,
      validate: {
        validator: function (v: string) {
          return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
        },
        message: (props) => `${props.value} is not a valid email!`,
      },
    },
    phone: {
      type: String,
      required: true,
      unique: true,
    },
    address: {
      type: String,
      required: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  },
);

supplierSchema.pre('findOneAndDelete', async function (next) {
  const supplier = await this.model.findOne(this.getQuery());

  const purchaseCount = await Purchase.countDocuments({
    supplier: supplier._id,
  });

  if (purchaseCount > 0) {
    const error = new AppError(
      httpStatus.BAD_REQUEST,
      'Cannot delete supplier with associated purchases',
    );

    return next(error);
  }

  next();
});

export const Supplier = mongoose.model<ISupplier>('Supplier', supplierSchema);
