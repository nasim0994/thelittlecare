import { model, Schema } from 'mongoose';
import { ICategory } from './categoryInterface';
import { SubCategory } from '../subCategory/subCategoryModel';

const categorySchema = new Schema<ICategory>({
  order: { type: Number, required: true },
  name: { type: String, required: true },
  icon: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  image: { type: String },
  shortDescription: { type: String },
  isFeatured: {
    type: Boolean,
    default: false,
  },
});

categorySchema.pre('findOneAndDelete', async function (next) {
  const categoryId = this.getQuery()['_id'];

  const subCategoryCount = await SubCategory.countDocuments({
    category: categoryId,
  });

  if (subCategoryCount > 0) {
    const err: any = new Error(
      'Cannot delete category with existing subcategories',
    );
    err.statusCode = 400;
    return next(err);
  }

  next();
});

export const Category = model<ICategory>('Category', categorySchema);
