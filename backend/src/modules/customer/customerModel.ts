import mongoose, { Schema } from 'mongoose';
import { ICustomer } from './customerInterface';
import bcrypt from 'bcrypt';
import { Order } from '../order/orderModel';

const customerSchema = new Schema<ICustomer>(
  {
    name: {
      type: String,
      required: true,
    },
    phone: {
      type: String,
      required: true,
      unique: true,
    },
    image: {
      type: String,
    },
    email: {
      type: String,
      trim: true,
    },
    lead: {
      type: Schema.Types.ObjectId,
      ref: 'Lead',
      default: null,
    },
    source: {
      type: String,
      default: 'e-commerce',
      required: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    address: {
      type: String,
      required: true,
    },
    password: {
      type: String,
      select: 0,
    },
  },
  {
    timestamps: true,
  },
);

customerSchema.pre('save', async function (next) {
  if (!this.password) {
    this.password = this.phone;
  }

  if (!this.isModified('password')) {
    return next();
  }

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// customer cannot delete if assigned to any order
customerSchema.pre('findOneAndDelete', async function (next) {
  const customerId = this.getQuery()['_id'];
  const hasOrders = await Order.countDocuments({ customer: customerId });
  if (hasOrders) {
    return next(new Error('Customer cannot be deleted while having orders'));
  }
  next();
});

export const Customer = mongoose.model<ICustomer>('Customer', customerSchema);
