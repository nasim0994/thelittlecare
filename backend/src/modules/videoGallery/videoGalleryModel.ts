import { model, Schema } from 'mongoose';
import { IVideoGallery } from './videoGalleryInterface';

const videoGallerySchema = new Schema<IVideoGallery>({
  videoId: { type: String, required: true },
});

export const VideoGallery = model<IVideoGallery>(
  'VideoGallery',
  videoGallerySchema,
);
