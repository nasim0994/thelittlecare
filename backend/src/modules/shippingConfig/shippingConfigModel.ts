import { model, Schema } from 'mongoose';
import { IShippingConfig } from './shippingConfigInterface';

const shippingConfigSchema = new Schema<IShippingConfig>({
  area: { type: String, required: true },
  time: { type: String, required: true },
  charge: { type: Number, required: true },
});

export const ShippingConfig = model<IShippingConfig>(
  'ShippingConfig',
  shippingConfigSchema,
);
