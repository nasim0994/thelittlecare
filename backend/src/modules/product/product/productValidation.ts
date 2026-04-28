import { z } from 'zod';

export const productValidation = z.object({});

export const updateProductValidation = productValidation.partial();
