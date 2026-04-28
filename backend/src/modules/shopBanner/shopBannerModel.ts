import { model, Schema } from 'mongoose';
import { IShopBanner } from './shopBannerInterface';

const shopBannerSchema = new Schema<IShopBanner>({
  image: { type: String, required: true },
});

export const ShopBanner = model<IShopBanner>('ShopBanner', shopBannerSchema);
