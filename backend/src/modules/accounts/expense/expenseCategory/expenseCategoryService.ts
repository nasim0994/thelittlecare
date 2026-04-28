import httpStatus from 'http-status';
import { IExpenseCategory } from './expenseCategoryInterface';
import { ExpenseCategory } from './expenseCategoryModel';
import AppError from '../../../../errors/AppError';

export const createExpenseCategoryService = async (data: IExpenseCategory) => {
  const result = await ExpenseCategory.create(data);
  return result;
};

export const getAllExpenseCategoryService = async () => {
  const result = await ExpenseCategory.find().sort({ order: 1 });
  return result;
};

export const getServiceByIdService = async (id: string) => {
  const result = await ExpenseCategory.findById(id);
  return result;
};

export const updateExpenseCategoryService = async (
  id: string,
  data: IExpenseCategory,
) => {
  const isExist = await ExpenseCategory.findById(id);
  if (!isExist)
    throw new AppError(httpStatus.NOT_FOUND, 'Expense Category not found');

  const result = await ExpenseCategory.findByIdAndUpdate(id, data, {
    new: true,
  });
  return result;
};

export const deleteExpenseCategoryService = async (id: string) => {
  const result = await ExpenseCategory.findByIdAndDelete(id);
  return result;
};
