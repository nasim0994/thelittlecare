import { model, Schema } from 'mongoose';
import { ISMSConfig } from './smsConfigInterface';

const smsConfigSchema = new Schema<ISMSConfig>({
  apiKey: {
    type: String,
    required: true,
  },
  userName: {
    type: String,
    required: true,
  },
  senderId: {
    type: String,
    required: true,
  },
});

export const SMSConfig = model<ISMSConfig>('SMSConfig', smsConfigSchema);
