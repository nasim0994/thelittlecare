import type { IPaymentMethod } from "./paymentMethodInterface";

export type ITransaction = {
  _id: string;
  date: Date;
  refModel: "Expense" | "Income" | "Investment" | "Order";
  refId: { [key: string]: any };
  paymentMethod: IPaymentMethod;
  amount: number;
  type: "debit" | "credit";
  note?: string;
};
