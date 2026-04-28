import { model, Schema } from 'mongoose';
import { IAbout } from './aboutInterface';

const aboutSchema = new Schema<IAbout>({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
});

export const About = model<IAbout>('About', aboutSchema);
