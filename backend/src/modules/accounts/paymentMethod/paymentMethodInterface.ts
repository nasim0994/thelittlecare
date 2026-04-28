export type IPaymentMethodType = 'bank' | 'mobileBanking' | 'cash';
export const PaymentMethodType = {
  bank: 'bank' as IPaymentMethodType,
  mobileBanking: 'mobileBanking' as IPaymentMethodType,
  cash: 'cash' as IPaymentMethodType,
};

export type IPaymentMethod = {
  name: string;
  type: IPaymentMethodType;
  accNumber: string;
  accHolderName: string;
  bankName?: string;
  branch?: string;
  isActive: boolean;
  balance: number;
};
