import httpStatus from 'http-status';
import { IAssetCategory } from './assetCategoryInterface';
import { AssetCategory } from './assetCategoryModel';
import AppError from '../../../../errors/AppError';

export const createAssetCategoryService = async (data: IAssetCategory) => {
  const result = await AssetCategory.create(data);
  return result;
};

export const getAllAssetCategoryService = async () => {
  const result = await AssetCategory.find().sort({ order: 1 });
  return result;
};

export const getServiceByIdService = async (id: string) => {
  const result = await AssetCategory.findById(id);
  return result;
};

export const updateAssetCategoryService = async (
  id: string,
  data: IAssetCategory,
) => {
  const isExist = await AssetCategory.findById(id);
  if (!isExist) throw new AppError(httpStatus.NOT_FOUND, 'Asset not found');

  const result = await AssetCategory.findByIdAndUpdate(id, data, {
    new: true,
  });
  return result;
};

export const deleteAssetCategoryService = async (id: string) => {
  const result = await AssetCategory.findByIdAndDelete(id);
  return result;
};
