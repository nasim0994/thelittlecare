import { Types } from 'mongoose';

export type IFund = {
  date: Date;
  amount: number;
  source: string;
  paymentMethod: Types.ObjectId;
  note?: string;
  addedBy: Types.ObjectId;
  updatedBy?: Types.ObjectId;
};
