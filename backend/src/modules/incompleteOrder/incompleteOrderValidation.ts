import { z } from 'zod';

export const incompleteOrderValidation = z.object({});

export const updateIncompleteOrderValidation =
  incompleteOrderValidation.partial();
