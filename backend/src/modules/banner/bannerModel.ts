import { model, Schema } from 'mongoose';
import { IBanner } from './bannerInterface';

const bannerSchema = new Schema<IBanner>({
  order: { type: Number, required: true },
  link: { type: String, required: true },
  image: { type: String, required: true },
});

export const Banner = model<IBanner>('Banner', bannerSchema);
