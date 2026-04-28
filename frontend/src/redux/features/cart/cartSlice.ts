import { createSlice } from "@reduxjs/toolkit";
import toast from "react-hot-toast";

export interface ICartItem {
  _id: string;
  title: string;
  thumbnail: string;
  quantity: number;
  price: number;
  discount?: number;
  discountType?: "percentage" | "flat";
  stock: number;
  size?: string | null;
  color?: string | null;
  sku?: string | null;
}

interface CartState {
  carts: ICartItem[];
}

const initialState: CartState = {
  carts: [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const { _id, sku } = action.payload;

      const cartItem = state?.carts.find((item) => {
        if (sku) {
          return item._id === _id && item.sku === sku;
        }
        return item._id === _id;
      });

      if (cartItem) {
        toast.error("Item already in cart");
      } else {
        state.carts.push(action.payload);
        toast.success("Item added to cart");
      }
    },

    removeFromCart: (state, action) => {
      const { _id, sku } = action.payload;

      const existingItemIndex = state.carts.findIndex((item) => {
        return sku ? item._id === _id && item.sku === sku : item._id === _id;
      });

      if (existingItemIndex !== -1) {
        state.carts.splice(existingItemIndex, 1);
      }
    },

    changeQuantity: (state, action) => {
      const { _id, sku, quantity } = action.payload;

      const cartItem = state?.carts.find((item) => {
        if (sku) {
          return item._id === _id && item.sku === sku;
        }
        return item._id === _id;
      });

      if (!cartItem || quantity < 1) return;

      if (cartItem?.stock < quantity) {
        toast.error(
          "Sorry! We have only " + cartItem?.stock + " items in stock.",
        );
        return;
      }

      cartItem.quantity = quantity;
    },

    clearCart: (state) => {
      state.carts = [];
    },

    buyNow: (state, action) => {
      state.carts = [];
      state.carts.push(action.payload);
    },
  },
});

export const { addToCart, removeFromCart, changeQuantity, clearCart, buyNow } =
  cartSlice.actions;
export default cartSlice.reducer;
