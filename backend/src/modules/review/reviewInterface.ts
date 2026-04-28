import { Types } from 'mongoose';

export type IReview = {
  customer: Types.ObjectId;
  product: Types.ObjectId;
  rating: number;
  description: string;
};
