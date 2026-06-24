import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type {Product} from "../../model.tsx";

// export interface Product {
//     id: number;
//     title: string;
//     price: number;
//     brand?: string;
//     thumbnail: string;
// }

interface ProductState {
    products: Product[];
    total: number;
    skip: number;
    limit: number;
    loading: boolean;
}

const initialState: ProductState = {
    products: [],
    total: 0,
    skip: 0,
    limit: 10,
    loading: false,
};

const productSlice = createSlice({
    name: "products",
    initialState,
    reducers: {
        setLoading: (state, action: PayloadAction<boolean>) => {
            state.loading = action.payload;
        },

        appendProducts: (state, action: PayloadAction<{ products: Product[]; total: number }>) => {
            const newProducts = action.payload.products;
            const existingIds = new Set(state.products.map((p) => p.id));
            const uniqueProducts = newProducts.filter((p) => !existingIds.has(p.id));
            state.products.push(...uniqueProducts);
            state.total = action.payload.total;
            state.loading = false;
        },

        incrementSkip: (state) => {
            state.skip += state.limit;
        },

        resetState: (state) => {
            state.products = [];
            state.skip = 0;
            state.total = 0;
            state.loading = false;
        }
    }
});

export const { appendProducts, incrementSkip, resetState, setLoading } = productSlice.actions;
export default productSlice.reducer;