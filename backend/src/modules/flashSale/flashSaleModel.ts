import { model, Schema } from 'mongoose';
import { IFlashSale } from './flashSaleInterface';

const flashSaleSchema = new Schema<IFlashSale>({
  title: { type: String, required: true },
  startDate: { type: String, required: true },
  endDate: { type: String, required: true },
  isActive: { type: Boolean, required: true, default: false },
  products: [
    {
      product: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
      discount: { type: Number, required: true },
      discountType: { type: String, required: true, default: 'percentage' },
    },
  ],
});

export const FlashSale = model<IFlashSale>('FlashSale', flashSaleSchema);
