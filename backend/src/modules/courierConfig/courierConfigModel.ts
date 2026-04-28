import { model, Schema } from 'mongoose';
import { ICourierConfig } from './courierConfigInterface';

const courierConfigSchema = new Schema<ICourierConfig>({
  steadfast: {
    api_key: { type: String },
    secret_key: { type: String },
    isLive: { type: Boolean, required: true, default: false },
  },
  pathao: {
    url: { type: String },
    clientId: { type: String },
    clientSecret: { type: String },
    username: { type: String },
    password: { type: String },
    storeId: { type: String },
    deliveryType: { type: String },
    itemType: { type: String },
    defaultWeight: { type: String },
    isLive: { type: Boolean, required: true, default: false },
  },
});

export const CourierConfig = model<ICourierConfig>(
  'CourierConfig',
  courierConfigSchema,
);
