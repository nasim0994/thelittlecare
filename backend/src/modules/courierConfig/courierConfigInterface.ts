export type ICourierConfig = {
  steadfast: {
    api_key: string;
    secret_key: string;
    isLive: boolean;
  };
  pathao: {
    url: string;
    clientId: string;
    clientSecret: string;
    username: string;
    password: string;
    storeId:string;
    deliveryType: string;
    itemType: string;
    defaultWeight: string;
    isLive: boolean;
  };
};
