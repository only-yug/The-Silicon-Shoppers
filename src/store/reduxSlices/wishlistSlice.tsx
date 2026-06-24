import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Product } from "../../model";

interface WishlistState {
    wishlistItems: Product[];
}

const initialState: WishlistState = {
    wishlistItems: [],
};

const wishlistSlice = createSlice({
    name: "wishlist",
    initialState,
    reducers: {
        addToWishlist: (state, action: PayloadAction<Product>) => {
            const newItem = action.payload;
            const existingItem = state.wishlistItems.find((item) => item.id === newItem.id);

            if (!existingItem) {
                state.wishlistItems.push(newItem);
            }
        },

        removeFromWishlist: (state, action: PayloadAction<number>) => {
            state.wishlistItems = state.wishlistItems.filter((item) => item.id !== action.payload);
        },
    },
});

export const { addToWishlist, removeFromWishlist } = wishlistSlice.actions;
export default wishlistSlice.reducer;
