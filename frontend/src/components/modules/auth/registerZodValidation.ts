import { z } from "zod";

export const registerZodValidation = z.object({
  name: z.string().min(1, "Name is required"),
  phone: z.string().min(1, "Phone is required"),
  email: z.string().optional(),
  password: z.string().min(8, "Password must be at least 8 characters"),
  rePassword: z.string().min(8, "Password must be at least 8 characters"),
});
