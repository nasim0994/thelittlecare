import type { IPaymentMethod } from "./accounts/paymentMethodInterface";
import type { ICustomer } from "./customerInterface";
import type { IProduct } from "./productInterface";

export interface IOrderProduct {
  productId: IProduct;
  discount?: number;
  quantity: number;
  sku?: string;
  price: number;
  _id: string;
}

export interface IShippingInfo {
  address: string;
  note?: string;
}

export interface IOrder {
  _id: string;
  date: string;
  customer: ICustomer;
  shippingInfo: IShippingInfo;
  invoiceNumber: string;
  totalPrice: number;
  shippingCharge: number;
  products: IOrderProduct[];
  status: "pending" | "shipped" | "delivered" | "cancelled";
  isPaid: boolean;
  paymentMethod: string;
  transactionId?: string;
  posDiscount?: number;
  couponCode?: string;
  couponDiscount?: number;
  orderType: string;
  myShippingCost?: number;
  posPayments?: {
    method: IPaymentMethod;
    amount: number;
  }[];
  dueAmount?: number;
  courierBy?: string;
  tracking_code?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ICourierData {
  pathao?: {
    logo: string;
    total_parcel: number;
    success_parcel: number;
    cancelled_parcel: number;
    success_ratio: number;
  };
  redx?: {
    logo: string;
    total_parcel: number;
    success_parcel: number;
    cancelled_parcel: number;
    success_ratio: number;
  };
  steadfast?: {
    logo: string;
    total_parcel: number;
    success_parcel: number;
    cancelled_parcel: number;
    success_ratio: number;
  };
  parceldex?: {
    logo: string;
    total_parcel: number;
    success_parcel: number;
    cancelled_parcel: number;
    success_ratio: number;
  };
  paperfly?: {
    logo: string;
    total_parcel: number;
    success_parcel: number;
    cancelled_parcel: number;
    success_ratio: number;
  };
  carrybee?: {
    logo: string;
    total_parcel: number;
    success_parcel: number;
    cancelled_parcel: number;
    success_ratio: number;
  };
  summary?: {
    total_parcel: number;
    success_parcel: number;
    cancelled_parcel: number;
    success_ratio: number;
  };
}
