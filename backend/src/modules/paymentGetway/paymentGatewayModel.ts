import { model, Schema } from 'mongoose';
import { IPaymentGateway } from './paymentGatewayInterface';

const paymentGatewaySchema = new Schema<IPaymentGateway>({
  SslCommerz: {
    store_id: { type: String, required: true },
    store_password: { type: String, required: true },
    isLive: { type: Boolean, default: false },
  },
  bkash: {
    app_key: { type: String, required: true },
    app_secret: { type: String, required: true },
    username: { type: String, required: true },
    password: { type: String, required: true },
    isLive: { type: Boolean, default: false },
  },
});

export const PaymentGateway = model<IPaymentGateway>(
  'PaymentGateway',
  paymentGatewaySchema,
);
