import type { IPaymentMethod } from "./paymentMethodInterface";

export type IFundTransfer = {
  _id: string;
  date: Date;
  fromPaymentMethod: IPaymentMethod;
  toPaymentMethod: IPaymentMethod;
  amount: number;
  note?: string;
};
