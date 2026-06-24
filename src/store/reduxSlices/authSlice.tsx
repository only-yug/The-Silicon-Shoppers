import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface User {
    id: number | string;
    username: string;
    email: string;
    firstName?: string;
    lastName?: string;
    image?: string;
}

interface AuthState {
    user: User | null;
    token: string | null;
    isAuthenticated: boolean;
    isLoginModalOpen: boolean;
}

const initialState: AuthState = {
    user: null,
    token: null,
    isAuthenticated: false,
    isLoginModalOpen: false,
};

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        loginSuccess: (state, action: PayloadAction<{ user: User; token: string }>) => {
            state.isAuthenticated = true;
            state.user = action.payload.user;
            state.token = action.payload.token;
            state.isLoginModalOpen = false;
        },
        logout: (state) => {
            state.isAuthenticated = false;
            state.user = null;
            state.token = null;
        },
        openLoginModal: (state) => {
            state.isLoginModalOpen = true;
        },
        closeLoginModal: (state) => {
            state.isLoginModalOpen = false;
        }
    },
});

export const { loginSuccess, logout, openLoginModal, closeLoginModal } = authSlice.actions;
export default authSlice.reducer;