import { model, Schema } from 'mongoose';
import { IFraudCheck } from './fraudCheckInterface';

const fraudCheckSchema = new Schema<IFraudCheck>({
  apiKey: {
    type: String,
    required: true,
  },
});

export const FraudCheck = model<IFraudCheck>('FraudCheck', fraudCheckSchema);
