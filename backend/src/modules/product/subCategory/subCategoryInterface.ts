import { Types } from 'mongoose';

export type ISubCategory = {
  name: string;
  category: Types.ObjectId;
  slug: string;
};
