import { model, Schema } from 'mongoose';
import { IHeadline } from './headlineInterface';

const headlineSchema = new Schema<IHeadline>({
  title: { type: String, required: true },
});

export const Headline = model<IHeadline>('Headline', headlineSchema);
