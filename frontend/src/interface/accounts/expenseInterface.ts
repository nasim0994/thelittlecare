import type { IUser } from "../userInterface";
import type { IPaymentMethod } from "./paymentMethodInterface";

export type IExpenseCategory = {
  _id: string;
  name: string;
};

export type IExpense = {
  _id: string;
  amount: number;
  category: IExpenseCategory;
  date: Date;
  note?: string;
  addedBy: IUser;
  updatedBy?: IUser;
  invoice: string;
  paymentMethod: IPaymentMethod;
  approvedBy: string;
  purpose: string;
};
