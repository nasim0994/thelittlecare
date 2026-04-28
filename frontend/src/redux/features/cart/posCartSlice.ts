import { createSlice } from "@reduxjs/toolkit";
import toast from "react-hot-toast";

export interface IPosCartItem {
  _id: string;
  title: string;
  thumbnail: string;
  quantity: number;
  price: number;
  stock: number;
  size?: string | null;
  color?: string | null;
  sku?: string | null;
}

interface PosCartState {
  posCarts: IPosCartItem[];
}

const initialState: PosCartState = {
  posCarts: [],
};

const posCartSlice = createSlice({
  name: "posCart",
  initialState,
  reducers: {
    addToPosCart: (state, action) => {
      const { _id, sku } = action.payload;

      const cartItem = state?.posCarts.find((item) => {
        if (sku) {
          return item._id === _id && item.sku === sku;
        }
        return item._id === _id;
      });

      if (cartItem) {
        cartItem.quantity += action.payload.quantity;
      } else {
        state.posCarts.unshift(action.payload);
      }
    },

    removeFromPosCart: (state, action) => {
      const { _id, sku } = action.payload;

      const existingItemIndex = state.posCarts.findIndex((item) => {
        return sku ? item._id === _id && item.sku === sku : item._id === _id;
      });

      if (existingItemIndex !== -1) {
        state.posCarts.splice(existingItemIndex, 1);
      }
    },

    changeQuantity: (state, action) => {
      const { _id, sku, quantity } = action.payload;

      const cartItem = state?.posCarts.find((item) => {
        if (sku) {
          return item._id === _id && item.sku === sku;
        }
        return item._id === _id;
      });

      if (!cartItem || quantity < 1) return;

      if (cartItem.stock < quantity) {
        toast.error(
          "Sorry! We have only " + cartItem.stock + " items in stock.",
        );
        return;
      }

      cartItem.quantity = quantity;
    },

    changePrice: (state, action) => {
      const { _id, sku, price } = action.payload;

      const cartItem = state?.posCarts.find((item) => {
        if (sku) {
          return item._id === _id && item.sku === sku;
        }
        return item._id === _id;
      });

      if (!cartItem) return;

      cartItem.price = price;
    },

    clearPosCart: (state) => {
      state.posCarts = [];
    },
  },
});

export const {
  addToPosCart,
  removeFromPosCart,
  changeQuantity,
  clearPosCart,
  changePrice,
} = posCartSlice.actions;
export default posCartSlice.reducer;
