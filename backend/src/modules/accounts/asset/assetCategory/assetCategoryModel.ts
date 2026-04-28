import { model, Schema } from 'mongoose';
import httpStatus from 'http-status';
import { IAssetCategory } from './assetCategoryInterface';
import { Asset } from '../asset/assetModel';
import AppError from '../../../../errors/AppError';

const assetCategorySchema = new Schema<IAssetCategory>(
  {
    name: {
      type: String,
      required: true,
      unique: true,
    },
  },
  { timestamps: true },
);

assetCategorySchema.pre('findOneAndDelete', async function (next) {
  const category = await this.model.findOne(this.getQuery());

  const productCount = await Asset.countDocuments({
    category: category?._id,
  });

  if (productCount > 0) {
    const error = new AppError(
      httpStatus.BAD_REQUEST,
      'Cannot delete category with associated asset',
    );

    return next(error);
  }

  next();
});

export const AssetCategory = model<IAssetCategory>(
  'AssetCategory',
  assetCategorySchema,
);
