import { model, Schema } from 'mongoose';
import { IColor } from './colorInterface';

const colorSchema = new Schema<IColor>({
  name: { type: String, required: true },
  code: { type: String, required: true },
});

export const Color = model<IColor>('Color', colorSchema);
