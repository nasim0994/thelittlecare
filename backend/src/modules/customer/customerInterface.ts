import { Types } from 'mongoose';

export interface ICustomer {
  name: string;
  phone: string;
  image?: string;
  email?: string;
  lead?: Types.ObjectId;
  source: string;
  isActive: boolean;
  address?: string;
  password: string;
}
