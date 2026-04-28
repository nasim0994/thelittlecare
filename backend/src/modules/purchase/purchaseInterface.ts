import { ObjectId, Types } from 'mongoose';

export type IItem = {
  product: ObjectId;
  quantity: number;
  purchasePrice: number;
  sku?: string;
  productTitle?: string;
};

export interface IPurchase {
  date: Date;
  invoice: number;
  supplier: Types.ObjectId;
  products: IItem[];
  totalAmount: number;
  vat: number;
  vatType: 'percentage' | 'fixed';
  discount: number;
  discountType: 'percentage' | 'fixed';
  paidAmount: number;
  dueAmount: number;
  notes: string;
  paymentMethod: Types.ObjectId;
}
