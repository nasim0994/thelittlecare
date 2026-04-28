import { model, Schema } from 'mongoose';
import { IFeature } from './featureInterface';

const featureSchema = new Schema<IFeature>({
  order: { type: Number, required: true },
  title: { type: String, required: true },
  image: { type: String, required: true },
  description: { type: String },
});

export const Feature = model<IFeature>('Feature', featureSchema);
