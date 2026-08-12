import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { DocumentImage } from "./type";



interface ImagesState {
    images: DocumentImage[];
}

const initialState: ImagesState = {
    images: [],
};

const imagesSlice = createSlice({
    name: "images",

    initialState,

    reducers: {
        /**
         * Add an image to a grid cell.
         * If the cell already contains an image,
         * replace it.
         */
        addImage: (
            state,
            action: PayloadAction<DocumentImage>,
        ) => {
            const image = action.payload;

            const existingIndex = state.images.findIndex(
                (item) => item.cellIndex === image.cellIndex,
            );

            if (existingIndex !== -1) {
                state.images[existingIndex] = image;
                return;
            }

            state.images.push(image);
        },

        /**
         * Update an existing image.
         */
        updateImage: (
            state,
            action: PayloadAction<DocumentImage>,
        ) => {
            const image = action.payload;

            const index = state.images.findIndex(
                (item) => item.id === image.id,
            );

            if (index !== -1) {
                state.images[index] = image;
            }
        },

        /**
         * Remove an image by ID.
         */
        removeImage: (
            state,
            action: PayloadAction<string>,
        ) => {
            state.images = state.images.filter(
                (image) => image.id !== action.payload,
            );
        },

        /**
         * Remove the image from a particular cell.
         */
        removeImageFromCell: (
            state,
            action: PayloadAction<number>,
        ) => {
            state.images = state.images.filter(
                (image) =>
                    image.cellIndex !== action.payload,
            );
        },

        /**
         * Remove all images.
         */
        clearImages: (state) => {
            state.images = [];
        },

        /**
         * Remove images that are outside the
         * currently selected grid.
         *
         * Example:
         * 4 × 4 → 2 × 2
         *
         * Cells 4–15 are removed.
         */
        removeImagesOutsideGrid: (
            state,
            action: PayloadAction<number>,
        ) => {
            const totalCells = action.payload;

            state.images = state.images.filter(
                (image) =>
                    image.cellIndex < totalCells,
            );
        },
    },
});

export const {
    addImage,
    updateImage,
    removeImage,
    removeImageFromCell,
    clearImages,
    removeImagesOutsideGrid,
} = imagesSlice.actions;

export default imagesSlice.reducer;