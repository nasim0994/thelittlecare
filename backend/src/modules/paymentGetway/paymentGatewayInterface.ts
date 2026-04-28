export type IPaymentGateway = {
  SslCommerz: {
    store_id: string;
    store_password: string;
    isLive: boolean;
  };
  bkash: {
    app_key: string;
    app_secret: string;
    username: string;
    password: string;
    isLive: boolean;
  };
};
