import { ObjectId } from 'mongoose';

export type IItem = {
  product: ObjectId;
  quantity: number;
  returnRate: number;
};

export type IPurchaseReturn = {
  supplier: ObjectId;
  purchase: ObjectId;
  products: IItem[];
  totalAmount: number;
  reason?: string;
};
