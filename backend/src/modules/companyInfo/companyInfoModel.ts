import { model, Schema } from 'mongoose';
import { ICompanyInfo } from './companyInfoInterface';

const companyInfoSchema = new Schema<ICompanyInfo>({
  name: {
    type: String,
  },
  startYear: {
    type: String,
  },
  bio: {
    type: String,
  },
});

export const CompanyInfo = model<ICompanyInfo>(
  'CompanyInfo',
  companyInfoSchema,
);
