export type ICoupon = {
  _id: string;
  code: string;
  minimumShopping: number;
  discountType: "flat" | "percentage";
  discount: number;
  startDate: string;
  endDate?: string;
  isActive: boolean;
};
