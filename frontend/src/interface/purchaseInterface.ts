import type { IProduct } from "./productInterface";
import type { ISupplier } from "./supplierInterface";

export type IItem = {
  product: IProduct | null;
  purchasePrice: number;
  sellingPrice: number;
  quantity: number;
};

export type IPurchase = {
  _id: string;
  date: Date;
  invoice: number;
  supplier: ISupplier | null;
  products: IItem[];
  totalAmount: number;
  vat: number;
  vatType: "percentage" | "fixed";
  discount: number;
  discountType: "percentage" | "fixed";
  paidAmount: number;
  dueAmount: number;
  paymentMethod: "cash" | "bank" | "mobile_banking" | "cheque";
  notes: string;
  status: "pending" | "received" | "cancelled" | "returned";
  isDeleted: boolean;
  createdAt: Date;
  updatedAt: Date;
};
