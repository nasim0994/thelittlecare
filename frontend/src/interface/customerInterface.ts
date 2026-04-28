export type ICustomer = {
  _id: string;
  name: string;
  phone: string;
  email?: string;
  source: "lead" | "e-commerce" | "admin";
  isActive: boolean;
  address?: string;
  password: string;
};
