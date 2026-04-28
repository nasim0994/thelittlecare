import { Types } from 'mongoose';

export type IFundTransfer = {
  date: Date;
  fromPaymentMethod: Types.ObjectId;
  toPaymentMethod: Types.ObjectId;
  amount: number;
  note?: string;
};
