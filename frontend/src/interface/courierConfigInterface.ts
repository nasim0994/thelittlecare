export type ICourierConfig = {
  _id?: string;
  steadfast: {
    api_key: string;
    secret_Key: string;
    isLive: boolean;
  };
  pathao: {
    url: string;
    clientId: string;
    clientSecret: string;
    username: string;
    password: string;
    storeId: string;
    deliveryType: string;
    itemType: string;
    defaultWeight: string;
    isLive: boolean;
  };
};
