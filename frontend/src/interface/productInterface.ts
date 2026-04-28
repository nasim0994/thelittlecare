import type { IBrand } from "./brandInterface";
import type { ICategory } from "./categoryInterface";
import type { ISubCategory } from "./subCategoryInterface";
import type { ISubSubCategory } from "./subSubCategoryInterface";

export type IProduct = {
  _id: string;
  thumbnail: string;
  galleries?: string[];
  title: string;
  slug: string;
  category: ICategory;
  subCategory?: ISubCategory;
  subSubCategory?: ISubSubCategory;
  brand?: IBrand;
  description: string;
  price: number;
  discount?: number;
  discountType?: "percentage" | "flat";
  stock: number;
  rating: number;
  reviewer: number;
  isFeatured: boolean;
  isActive: boolean;
  barcode?: string;
  purchasePrice?: number;

  isVariant: boolean;
  variants?: {
    sku: string;
    color?: string;
    colorCode?: string;
    size?: string;
    stock: number;
    price: number;
    purchasePrice?: number;
  }[];
};
