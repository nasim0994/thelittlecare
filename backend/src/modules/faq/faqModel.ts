import { model, Schema } from 'mongoose';
import { IFaq } from './faqInterface';

const faqSchema = new Schema<IFaq>({
  question: { type: String, required: true },
  ans: { type: String, required: true },
});

export const Faq = model<IFaq>('Faq', faqSchema);
