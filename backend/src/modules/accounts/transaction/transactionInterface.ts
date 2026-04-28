import { Types } from 'mongoose';

export type ITransaction = {
  date: Date;
  refModel: 'Expense' | 'Income' | 'Investment' | 'Order';
  refId: Types.ObjectId;
  paymentMethod: Types.ObjectId;
  amount: number;
  type: 'debit' | 'credit';
  note?: string;
};
