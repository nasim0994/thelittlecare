import { z } from 'zod';

export const shopBannerValidation = z.object({});

export const updateShopBannerValidation = shopBannerValidation.partial();
