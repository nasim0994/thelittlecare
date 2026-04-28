import type { IUser } from "../userInterface";

export type IAssetCategory = {
  _id: string;
  name: string;
  createdAt?: Date;
  updatedAt?: Date;
};

export type IAsset = {
  _id: string;
  name: string;
  amount: number;
  quantity: number;
  category: IAssetCategory;
  date: Date;
  note?: string;
  addedBy: IUser;
  updatedBy?: IUser;
};
