import { model, Schema } from 'mongoose';
import { ISMTPConfig } from './smtpConfigInterface';

const sMTPConfigSchema = new Schema<ISMTPConfig>({
  host: { type: String, required: true },
  port: { type: Number, required: true },
  user: { type: String, required: true },
  pass: { type: String, required: true },
});

export const SMTPConfig = model<ISMTPConfig>('SMTPConfig', sMTPConfigSchema);
