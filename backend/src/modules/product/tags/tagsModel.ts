import { model, Schema } from 'mongoose';
import { ITags } from './tagsInterface';

const tagsSchema = new Schema<ITags>({
  name: { type: String, required: true },
});

export const Tags = model<ITags>('Tags', tagsSchema);
