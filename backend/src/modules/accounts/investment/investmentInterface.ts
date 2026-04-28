import { Types } from 'mongoose';

export type IInvestment = {
  date: Date;
  investBy: string;
  amount: number;
  paymentMethod: Types.ObjectId;
  note?: string;
  addedBy: Types.ObjectId;
  updatedBy?: Types.ObjectId;
};
