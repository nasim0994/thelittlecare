export type IFlashSale = {
  title: string;
  startDate: string;
  endDate: string;
  isActive: boolean;
  products: {
    product: string;
    discount: number;
    discountType: string;
  }[];
};
