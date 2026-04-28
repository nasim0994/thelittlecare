export type IPaymentMethodType = "bank" | "mobileBanking" | "cash";

export type IPaymentMethod = {
  _id: string;
  name: string;
  type: IPaymentMethodType;
  accNumber: string;
  accHolderName: string;
  bankName?: string;
  branch?: string;
  isActive: boolean;
  balance: number;
};
