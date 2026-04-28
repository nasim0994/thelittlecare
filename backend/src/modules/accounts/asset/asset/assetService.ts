import httpStatus from 'http-status';
import AppError from '../../../../errors/AppError';
import { IAsset } from './assetInterface';
import { Asset } from './assetModel';
import QueryBuilder from '../../../../builders/QueryBuilder';

export const createAssetService = async (data: IAsset) => {
  const result = await Asset.create(data);
  return result;
};

export const getAllAssetService = async (query: Record<string, unknown>) => {
  const AssetQuery = new QueryBuilder(
    Asset.find().populate('addedBy category', 'name'),
    query,
  )
    .search([])
    .filter()
    .sort()
    .paginate()
    .fields();

  const meta = await AssetQuery.countTotal();
  const data = await AssetQuery.modelQuery;

  const AssetQueryForTotals = new QueryBuilder(
    Asset.find({}, { amount: 1 }),
    query,
  )
    .search([])
    .filter();

  const allFilteredAssets = await AssetQueryForTotals.modelQuery;

  const totalAmount = allFilteredAssets.reduce(
    (sum, payment: any) => sum + (payment.amount || 0),
    0,
  );

  return {
    meta,
    data,
    totalAmount,
  };
};

export const getServiceByIdService = async (id: string) => {
  const result = await Asset.findById(id).populate('category addedBy', 'name');
  return result;
};

export const updateAssetService = async (id: string, data: IAsset) => {
  const isExist = await Asset.findById(id);
  if (!isExist) throw new AppError(httpStatus.NOT_FOUND, 'Service not found');

  const result = await Asset.findByIdAndUpdate(id, data, {
    new: true,
  });
  return result;
};

export const deleteAssetService = async (id: string) => {
  const result = await Asset.findByIdAndDelete(id);
  return result;
};
