
import { configureStore, createSlice } from "@reduxjs/toolkit";

const appSlice = createSlice({
    name: "app",
    initialState: {
        isLoading: false,
    },
    reducers: {
        setLoading: (state, action) => {
            state.isLoading = action.payload;
        },
    },
});

export const { setLoading } = appSlice.actions;

export const store = configureStore({
    reducer: {
        app: appSlice.reducer,
    },
});
