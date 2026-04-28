import { model, Schema } from 'mongoose';
import { ICampaignBanner } from './campaignBannerInterface';

const campaignBannerSchema = new Schema<ICampaignBanner>({
  order: { type: Number, required: true },
  link: { type: String, required: true },
  image: { type: String, required: true },
});

export const CampaignBanner = model<ICampaignBanner>(
  'CampaignBanner',
  campaignBannerSchema,
);
