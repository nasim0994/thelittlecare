import httpStatus from 'http-status';
import AppError from '../../errors/AppError';
import { IIncompleteOrder } from './incompleteOrderInterface';
import { IncompleteOrder } from './incompleteOrderModel';
import QueryBuilder from '../../builders/QueryBuilder';

export const addIncompleteOrderService = async (data: IIncompleteOrder) => {
  const result = await IncompleteOrder.create(data);
  return result;
};

export const getAllIncompleteOrderService = async (
  query: Record<string, unknown>,
) => {
  const OrderQuery = new QueryBuilder(
    IncompleteOrder.find().populate(
      'products.productId',
      'thumbnail title slug',
    ),
    query,
  )
    .search(['customer.name', 'customer.phone'])
    .filter()
    .sort()
    .paginate()
    .fields();

  const meta = await OrderQuery.countTotal();
  const data = await OrderQuery.modelQuery;

  return {
    meta,
    data,
  };
};

export const getSingleIncompleteOrderService = async (id: string) => {
  const result = await IncompleteOrder.findById(id);
  return result;
};

export const updateIncompleteOrderService = async (
  id: string,
  data: IIncompleteOrder,
) => {
  const isExist = await IncompleteOrder.findById(id);
  if (!isExist)
    throw new AppError(httpStatus.NOT_FOUND, 'IncompleteOrder not found !');

  const result = await IncompleteOrder.findByIdAndUpdate(id, data, {
    new: true,
  });
  return result;
};

export const deleteIncompleteOrderService = async (id: string) => {
  const isExist = await IncompleteOrder.findById(id);
  if (!isExist)
    throw new AppError(httpStatus.NOT_FOUND, 'IncompleteOrder not found !');

  await IncompleteOrder.findByIdAndDelete(id);
  return true;
};

export const deleteMultiIncompleteOrderService = async (ids: string[]) => {
  const result = await IncompleteOrder.deleteMany({ _id: { $in: ids } });
  if (result.deletedCount === 0)
    throw new AppError(httpStatus.NOT_FOUND, 'IncompleteOrders not found !');
  return true;
};
