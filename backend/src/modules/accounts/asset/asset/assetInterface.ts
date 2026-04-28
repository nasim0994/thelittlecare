import { Types } from 'mongoose';
import { IAssetCategory } from '../assetCategory/assetCategoryInterface';

export type IAsset = {
  name: string;
  amount: number;
  category: IAssetCategory;
  date: Date;
  note?: string;
  quantity: number;
  addedBy: Types.ObjectId;
  updatedBy?: Types.ObjectId;
};
