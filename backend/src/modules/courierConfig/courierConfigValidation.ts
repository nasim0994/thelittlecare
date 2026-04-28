import { z } from 'zod';

export const courierConfigValidation = z.object({});

export const updateCourierConfigValidation = courierConfigValidation.partial();
