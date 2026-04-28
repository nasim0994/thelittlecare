export type IFlashSale = {
  _id: string;
  title: string;
  startDate: string;
  endDate: string;
  isActive: boolean;
  flashProducts: {
    product: string;
    discount: number;
    discountType: string;
  }[];
};
