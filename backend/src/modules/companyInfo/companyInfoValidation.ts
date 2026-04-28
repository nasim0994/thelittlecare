import { z } from 'zod';

export const companyInfoValidation = z.object({});

export const updateCompanyInfoValidation = companyInfoValidation.partial();
