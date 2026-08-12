import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type DocumentFont = "sans" | "serif" | "mono";

export interface GridSize {
    rows: number;
    columns: number;
}

export interface ImageGridState {
    schoolName: string;

    nicCode: string;
    email: string;
    udiseCode: string;

    showOrderDate: boolean;
    orderNumber: string;
    date: string;

    subheading: string;
    title: string;

    schoolNameFont: DocumentFont;
    infoRowFont: DocumentFont;
    orderDateFont: DocumentFont;
    subheadingFont: DocumentFont;
    titleFont: DocumentFont;

    grid: GridSize;
}

const DEFAULT_SCHOOL_NAME =
    "PM SHRI GOVT. SENIOR SECONDARY SCHOOL DHANAU";

const DEFAULT_NIC_CODE = "221044";

const DEFAULT_EMAIL = "gsssdhanau@gmail.com";

const DEFAULT_UDISE_CODE = "08170703319";

const DEFAULT_ORDER_PREFIX =
    "पीएम श्री/राउमावि/धनाऊ/2026-27/";

const initialState: ImageGridState = {
    schoolName: DEFAULT_SCHOOL_NAME,

    nicCode: DEFAULT_NIC_CODE,
    email: DEFAULT_EMAIL,
    udiseCode: DEFAULT_UDISE_CODE,

    showOrderDate: true,
    orderNumber: DEFAULT_ORDER_PREFIX,
    date: "",

    subheading: "",
    title: "",

    schoolNameFont: "serif",
    infoRowFont: "sans",
    orderDateFont: "sans",
    subheadingFont: "sans",
    titleFont: "sans",

    grid: {
        rows: 2,
        columns: 2,
    },
};

const imageGridSlice = createSlice({
    name: "imageGrid",
    initialState,

    reducers: {
        setSchoolName: (state, action: PayloadAction<string>) => {
            state.schoolName = action.payload;
        },

        setNicCode: (state, action: PayloadAction<string>) => {
            state.nicCode = action.payload;
        },

        setEmail: (state, action: PayloadAction<string>) => {
            state.email = action.payload;
        },

        setUdiseCode: (state, action: PayloadAction<string>) => {
            state.udiseCode = action.payload;
        },

        setShowOrderDate: (state, action: PayloadAction<boolean>) => {
            state.showOrderDate = action.payload;
        },

        setOrderNumber: (state, action: PayloadAction<string>) => {
            state.orderNumber = action.payload;
        },

        setDate: (state, action: PayloadAction<string>) => {
            state.date = action.payload;
        },

        setSubheading: (state, action: PayloadAction<string>) => {
            state.subheading = action.payload;
        },

        setTitle: (state, action: PayloadAction<string>) => {
            state.title = action.payload;
        },

        setSchoolNameFont: (
            state,
            action: PayloadAction<DocumentFont>,
        ) => {
            state.schoolNameFont = action.payload;
        },

        setInfoRowFont: (
            state,
            action: PayloadAction<DocumentFont>,
        ) => {
            state.infoRowFont = action.payload;
        },

        setOrderDateFont: (
            state,
            action: PayloadAction<DocumentFont>,
        ) => {
            state.orderDateFont = action.payload;
        },

        setSubheadingFont: (
            state,
            action: PayloadAction<DocumentFont>,
        ) => {
            state.subheadingFont = action.payload;
        },

        setTitleFont: (
            state,
            action: PayloadAction<DocumentFont>,
        ) => {
            state.titleFont = action.payload;
        },

        setGrid: (state, action: PayloadAction<GridSize>) => {
            state.grid = action.payload;
        },

        resetImageGrid: () => initialState,
    },
});

export const {
    setSchoolName,
    setNicCode,
    setEmail,
    setUdiseCode,
    setShowOrderDate,
    setOrderNumber,
    setDate,
    setSubheading,
    setTitle,
    setSchoolNameFont,
    setInfoRowFont,
    setOrderDateFont,
    setSubheadingFont,
    setTitleFont,
    setGrid,
    resetImageGrid,
} = imageGridSlice.actions;

export {
    DEFAULT_SCHOOL_NAME,
    DEFAULT_NIC_CODE,
    DEFAULT_EMAIL,
    DEFAULT_UDISE_CODE,
    DEFAULT_ORDER_PREFIX,
};

export default imageGridSlice.reducer;