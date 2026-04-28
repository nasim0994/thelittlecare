import { z } from 'zod';

export const videoGalleryValidation = z.object({
  videoId: z.string().min(1, 'Video ID is required'),
});

export const updateVideoGalleryValidation = videoGalleryValidation.partial();
