import type { IUser } from "../userInterface";
import type { IPaymentMethod } from "./paymentMethodInterface";

export type IInvestment = {
  _id: string;
  investBy: string;
  amount: number;
  date: Date;
  paymentMethod: IPaymentMethod;
  note?: string;
  addedBy: IUser;
  updatedBy?: IUser;
};
