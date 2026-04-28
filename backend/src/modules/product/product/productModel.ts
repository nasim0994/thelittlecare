import { model, Schema } from 'mongoose';
import { IProduct } from './productInterface';

const productSchema = new Schema<IProduct>(
  {
    thumbnail: {
      type: String,
      required: true,
    },
    galleries: {
      type: [String],
    },
    title: {
      type: String,
      required: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
    },
    category: {
      type: Schema.Types.ObjectId,
      ref: 'Category',
      required: true,
    },
    subCategory: {
      type: Schema.Types.ObjectId,
      ref: 'SubCategory',
    },
    subSubCategory: {
      type: Schema.Types.ObjectId,
      ref: 'SubSubCategory',
    },
    brand: {
      type: Schema.Types.ObjectId,
      ref: 'Brand',
    },
    description: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
    },
    discount: {
      type: Number,
    },
    discountType: {
      type: String,
      enum: ['flat', 'percentage'],
    },
    stock: {
      type: Number,
      required: true,
      default: 0,
    },
    purchasePrice: {
      type: Number,
    },
    wholesalePrice: {
      type: Number,
    },
    rating: {
      type: Number,
      default: 0,
    },
    reviewer: {
      type: Number,
      default: 0,
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    barcode: {
      type: String,
      unique: true,
      sparse: true,
    },
    isBackOrderable: {
      type: Boolean,
      default: false,
    },
    isVariant: {
      type: Boolean,
      default: false,
    },
    variants: [
      {
        stock: {
          type: Number,
        },
        price: {
          type: Number,
        },
        sku: {
          type: String,
          sparse: true,
        },
        color: {
          type: String,
        },
        colorCode: {
          type: String,
        },
        size: {
          type: String,
        },
        purchasePrice: {
          type: Number,
        },
        wholesalePrice: {
          type: Number,
        },
      },
    ],
  },
  { timestamps: true },
);

productSchema.index(
  { 'variants.sku': 1 },
  { unique: true, partialFilterExpression: { isVariant: true } },
);

export const Product = model<IProduct>('Product', productSchema);
