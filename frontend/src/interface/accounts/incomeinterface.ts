import type { IUser } from "../userInterface";
import type { IPaymentMethod } from "./paymentMethodInterface";

export type IIncome = {
  _id: string;
  date: Date;
  amount: number;
  source: string;
  paymentMethod: IPaymentMethod;
  note?: string;
  addedBy: IUser;
  updatedBy?: IUser;
};
