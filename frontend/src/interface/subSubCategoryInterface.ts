import type { ICategory } from "./categoryInterface";
import type { ISubCategory } from "./subCategoryInterface";

export type ISubSubCategory = {
  _id: string;
  name: string;
  slug: string;
  category: ICategory;
  subCategory: ISubCategory;
};
