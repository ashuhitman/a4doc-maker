import { configureStore } from "@reduxjs/toolkit";

import imageGridReducer from "../features/imageGrid/imageGridSlice";
import imageReducer from "../features/images/imageSlice";


export const store = configureStore({
    reducer: {
        imageGrid: imageGridReducer,
        images: imageReducer,
    },
});

export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;