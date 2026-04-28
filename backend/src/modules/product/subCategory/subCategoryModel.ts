import { model, Schema } from 'mongoose';
import { ISubCategory } from './subCategoryInterface';
import { SubSubCategory } from '../subSubCategory/subSubCategoryModel';

const subCategorySchema = new Schema<ISubCategory>({
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  category: { type: Schema.Types.ObjectId, ref: 'Category', required: true },
});

subCategorySchema.pre('findOneAndDelete', async function (next) {
  const subCategoryId = this.getQuery()['_id'];

  const subSubCategoryCount = await SubSubCategory.countDocuments({
    subCategory: subCategoryId,
  });

  if (subSubCategoryCount > 0) {
    const err: any = new Error(
      'Cannot delete subcategory with existing sub-subcategories',
    );
    err.statusCode = 400;
    return next(err);
  }

  next();
});

export const SubCategory = model<ISubCategory>(
  'SubCategory',
  subCategorySchema,
);
