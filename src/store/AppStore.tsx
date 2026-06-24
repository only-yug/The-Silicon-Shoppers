import { configureStore } from "@reduxjs/toolkit";
import productReducer from "./reduxSlices/productSlice";
import authReducer from "./reduxSlices/authSlice";
import currentPageReducer from "./reduxSlices/productPage"
import cartReducer from "./reduxSlices/CartSlice.tsx";
import wishlistReducer from "./reduxSlices/wishlistSlice.tsx";
export const appStore = configureStore({
    reducer: {
        products: productReducer,
        auth: authReducer,
        currentPage: currentPageReducer,
        cart: cartReducer,
        wishlist: wishlistReducer,
    },
});

export type RootState = ReturnType<typeof appStore.getState>;
export type AppDispatch = typeof appStore.dispatch;