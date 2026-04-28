import { model, Schema } from 'mongoose';
import { IHowItWork } from './howItWorkInterface';

const howItWorkSchema = new Schema<IHowItWork>({
  order: { type: Number, required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  image: { type: String, required: true },
});

export const HowItWork = model<IHowItWork>('HowItWork', howItWorkSchema);
