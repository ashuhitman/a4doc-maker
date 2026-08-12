import { createBrowserRouter } from "react-router-dom";

import HomePage from "../pages/HomePage";
import ImageGridSetupPage from "../pages/ImageGridSetupPage";
import DocumentEditorPage from "../pages/DocumentEditorPage";
import PrintPreviewPage from "../pages/PrintPreviewPage";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <HomePage />,
    },
    {
        path: "/template/image-grid",
        element: <ImageGridSetupPage />,
    },
    {
        path: "/document/image-grid",
        element: <DocumentEditorPage />,
    }
]);