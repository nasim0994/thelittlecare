import httpStatus from 'http-status';
import AppError from '../../errors/AppError';
import { ISupplier } from './supplierInterface';
import { Supplier } from './supplierModel';
import QueryBuilder from '../../builders/QueryBuilder';

export const addSupplierService = async (data: ISupplier) => {
  const result = await Supplier.create(data);
  return result;
};

export const getAllSupplierService = async (query: Record<string, unknown>) => {
  const result = new QueryBuilder(Supplier.find(), query)
    .sort()
    .paginate()
    .filter()
    .search(['name', 'storeName', 'phone']);
  const meta = await result.countTotal();
  const data = await result.modelQuery;

  return {
    meta,
    data,
  };
};

export const getSingleSupplierService = async (id: string) => {
  const result = await Supplier.findById(id);
  return result;
};

export const updateSupplierService = async (id: string, data: ISupplier) => {
  const isExist = await Supplier.findById(id);
  if (!isExist) throw new AppError(httpStatus.NOT_FOUND, 'Supplier not found!');

  const result = await Supplier.findByIdAndUpdate(id, data, { new: true });
  return result;
};

export const deleteSupplierService = async (id: string) => {
  const isExist = await Supplier.findById(id);
  if (!isExist) throw new AppError(httpStatus.NOT_FOUND, 'Supplier not found!');

  const result = await Supplier.findByIdAndDelete(id);
  return result;
};
