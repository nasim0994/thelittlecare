import { Types } from 'mongoose';
import { ICustomer } from '../customer/customerInterface';

export interface IOrderProduct {
  productId: Types.ObjectId;
  price: number;
  discount?: number;
  quantity: number;
  sku?: string;
}

export interface IShippingInfo {
  address: string;
  note?: string;
}

export interface IOrder {
  date: Date;
  customer: ICustomer;
  shippingInfo: IShippingInfo;
  invoiceNumber: string;
  totalPrice: number;
  shippingCharge: number;
  products: IOrderProduct[];
  status: string;
  isPaid: boolean;
  paymentMethod?: string;
  transactionId?: string;
  posDiscount?: number;
  couponCode?: string;
  couponDiscount?: number;
  orderType: string;
  courierBy?: string;
  tracking_code?: string;
  myShippingCost?: number;
  posPayments?: {
    method?: string;
    amount?: number;
  }[];
  dueAmount?: number;

  // just for type checking in some cases
  paymentInfo?: {
    paymentMethod: {
      _id: string;
      name: string;
      type: string;
    };
    manualAccountNumber: string;
    manualTransactionId: string;
  };
}
