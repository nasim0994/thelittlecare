import type { IProduct } from "./productInterface";
import type { IPurchase } from "./purchaseInterface";
import type { ISupplier } from "./supplierInterface";

export type IItem = {
  product: IProduct | null;
  quantity: number;
  returnRate: number;
};

export type IPurchaseReturn = {
  _id: string;
  createdAt: Date;
  supplier: ISupplier | null;
  purchase: IPurchase | null;
  products: IItem[];
  totalAmount: number;
  reason?: string;
};
