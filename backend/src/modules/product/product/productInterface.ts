import { Types } from 'mongoose';

export type IProduct = {
  thumbnail: string;
  galleries?: string[];
  title: string;
  slug: string;
  category: Types.ObjectId;
  subCategory?: Types.ObjectId;
  subSubCategory?: Types.ObjectId;
  brand?: Types.ObjectId;
  description: string;
  price: number;
  discount?: number;
  discountType?: 'flat' | 'percentage';
  stock: number;
  purchasePrice?: number;
  wholesalePrice?: number;
  rating: number;
  reviewer: number;
  isFeatured: boolean;
  isActive: boolean;
  isBackOrderable: boolean;
  barcode?: string;

  isVariant: boolean;
  variants?: {
    sku: string;
    stock: number;
    price: number;
    color?: string;
    colorCode?: string;
    size?: string;
    purchasePrice?: number;
    wholesalePrice?: number;
  }[];
};
