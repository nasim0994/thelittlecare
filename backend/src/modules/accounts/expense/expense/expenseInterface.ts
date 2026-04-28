import { Types } from 'mongoose';
import { IExpenseCategory } from '../expenseCategory/expenseCategoryInterface';

export type IExpense = {
  amount: number;
  category: IExpenseCategory;
  date: Date;
  note?: string;
  invoice: string;
  approvedBy: string;
  purpose: string;
  paymentMethod: Types.ObjectId;
  addedBy: Types.ObjectId;
  updatedBy?: Types.ObjectId;
};
