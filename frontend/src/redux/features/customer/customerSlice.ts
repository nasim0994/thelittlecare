import { createSlice } from "@reduxjs/toolkit";

export type TCustomer = {
  profileUrl?: string;
  _id: string;
  name: string;
  phone: string;
  image?: string;
  email?: string;
  role: string;
  iat: number;
  exp: number;
};

type TCustomerState = {
  loggedCustomer: TCustomer | null;
  token: null | string;
};

const initialState: TCustomerState = {
  loggedCustomer: null,
  token: null,
};

const customerSlice = createSlice({
  name: "customer",
  initialState,
  reducers: {
    customerLoggedIn: (state, action) => {
      state.token = action.payload.token;
      state.loggedCustomer = action.payload.customer;
    },
    customerLogout: (state) => {
      state.token = null;
      state.loggedCustomer = null;
    },
    updateLoggedCustomer: (state, action) => {
      state.loggedCustomer = {
        ...state.loggedCustomer,
        ...action.payload,
      };
    },
  },
});

export const { customerLoggedIn, customerLogout, updateLoggedCustomer } =
  customerSlice.actions;
export default customerSlice.reducer;
