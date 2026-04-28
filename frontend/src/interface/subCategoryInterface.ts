import type { ICategory } from "./categoryInterface";

export type ISubCategory = {
  _id: string;
  name: string;
  slug: string;
  category: ICategory;
};
