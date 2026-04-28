import { model, Schema } from 'mongoose';
import { IContact } from './contactInterface';

const contactSchema = new Schema<IContact>({
  title: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  address: { type: String, required: true },
  bio: { type: String, required: true },
  whatsappLink: { type: String, required: true },
  messengerLink: { type: String, required: true },
  socials: [
    {
      icon: { type: String, required: true },
      url: { type: String, required: true },
    },
  ],
});

export const Contact = model<IContact>('Contact', contactSchema);
