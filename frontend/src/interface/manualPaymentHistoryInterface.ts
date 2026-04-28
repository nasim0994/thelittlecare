import type { IOrder } from "./orderInterface";

export type IManualPaymentHistory = {
  _id: string;
  date: Date;
  order: IOrder;
  accountNumber: string;
  transactionId: string;
  paymentMethod: string;
  status: string;
};
