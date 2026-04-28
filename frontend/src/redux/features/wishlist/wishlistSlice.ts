import { createSlice } from "@reduxjs/toolkit";
import toast from "react-hot-toast";

export interface IWishlistItem {
  _id: string;
}

interface WishlistState {
  wishlists: IWishlistItem[];
}

const initialState: WishlistState = {
  wishlists: [],
};

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState,
  reducers: {
    toggleWishlist: (state, action) => {
      const itemIndex = state.wishlists.findIndex(
        (item) => item._id === action.payload._id
      );
      if (itemIndex >= 0) {
        state.wishlists.splice(itemIndex, 1);
        toast.error("Removed from wishlist");
      } else {
        state.wishlists.push(action.payload);
        toast.success("Added to wishlist");
      }
    },

    clearWishlist: (state) => {
      state.wishlists = [];
    },
  },
});

export const { toggleWishlist, clearWishlist } = wishlistSlice.actions;
export default wishlistSlice.reducer;
