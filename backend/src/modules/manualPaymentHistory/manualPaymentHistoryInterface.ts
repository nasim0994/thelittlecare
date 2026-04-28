import { Types } from 'mongoose';

export type IManualPaymentHistory = {
  date: Date;
  order: Types.ObjectId;
  accountNumber: string;
  transactionId: string;
  paymentMethod: string;
  status: string;
};
