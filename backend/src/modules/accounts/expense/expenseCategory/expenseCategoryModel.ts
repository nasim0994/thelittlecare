import { model, Schema } from 'mongoose';
import { IExpenseCategory } from './expenseCategoryInterface';
import { Expense } from '../expense/expenseModel';
import httpStatus from 'http-status';
import AppError from '../../../../errors/AppError';

const expenseCategorySchema = new Schema<IExpenseCategory>(
  {
    name: {
      type: String,
      required: true,
      unique: true,
    },
  },
  { timestamps: true },
);

expenseCategorySchema.pre('findOneAndDelete', async function (next) {
  const category = await this.model.findOne(this.getQuery());

  const productCount = await Expense.countDocuments({
    category: category?._id,
  });

  if (productCount > 0) {
    const error = new AppError(
      httpStatus.BAD_REQUEST,
      'Cannot delete category with associated expenses',
    );

    return next(error);
  }

  next();
});

export const ExpenseCategory = model<IExpenseCategory>(
  'ExpenseCategory',
  expenseCategorySchema,
);
