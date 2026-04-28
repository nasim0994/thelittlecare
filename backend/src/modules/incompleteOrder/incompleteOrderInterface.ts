import { IOrderProduct } from '../order/orderInterface';

export type IIncompleteOrderCustomer = {
  name: string;
  phone: string;
  address?: string;
};

export type IIncompleteOrder = {
  date: Date;
  customer: IIncompleteOrderCustomer;
  products: IOrderProduct[];
};
