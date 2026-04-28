import { model, Schema } from 'mongoose';
import { IReview } from './reviewInterface';

const reviewSchema = new Schema<IReview>({
  customer: { type: Schema.Types.ObjectId, ref: 'Customer', required: true },
  product: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
  rating: { type: Number, required: true },
  description: { type: String, required: true },
});

export const Review = model<IReview>('Review', reviewSchema);
