import { z } from "zod";

export const loginZodValidation = z.object({
  phone: z.string().min(1, "Phone is required"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});
