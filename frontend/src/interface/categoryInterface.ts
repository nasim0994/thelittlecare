import type { ISubSubCategory } from "./subSubCategoryInterface";

export type ICategory = {
  _id: string;
  order: number;
  icon: string;
  name: string;
  slug: string;
  image?: string;
  shortDescription?: string;
  isFeatured: boolean;
};

export type ISubCategoryWithChild = {
  _id: string;
  name: string;
  slug: string;
  children?: ISubSubCategory[];
};

export type ICategoryWithChild = {
  _id: string;
  order: number;
  name: string;
  slug: string;
  icon: string;
  image?: string;
  shortDescription?: string;
  isFeatured: boolean;
  children?: ISubCategoryWithChild[];
};
