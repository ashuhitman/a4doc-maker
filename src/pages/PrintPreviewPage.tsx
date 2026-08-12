import {
    ArrowLeft,
    Download,
    FileImage,
    Printer,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import { useAppSelector } from "../app/hooks";

import A4Document from "../components/document/A4Document";
import DocumentBody from "../components/document/DocumentBody";
import DocumentFooter from "../components/document/DocumentFooter";
import DocumentHeader from "../components/document/DocumentHeader";
import ImageGridContent from "../components/document/templates/ImageGridContent";

function PrintPreviewPage() {
    const navigate = useNavigate();

    const {
        schoolName,
        nicCode,
        email,
        udiseCode,
        showOrderDate,
        orderNumber,
        date,
        subheading,
        title,
        schoolNameFont,
        infoRowFont,
        orderDateFont,
        subheadingFont,
        titleFont,
        grid,
    } = useAppSelector(
        (state) => state.imageGrid,
    );

    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="min-h-screen bg-slate-100">
            {/* ==================================================
          TOOLBAR
          ================================================== */}

            <header className="print:hidden sticky top-0 z-30 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur">
                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-3 sm:px-6">
                    {/* Left */}
                    <div className="flex min-w-0 items-center gap-2 sm:gap-3">
                        <button
                            type="button"
                            onClick={() =>
                                navigate("/document/editor")
                            }
                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50 hover:text-slate-900"
                            aria-label="Back to editor"
                        >
                            <ArrowLeft size={17} />
                        </button>

                        <div className="hidden h-7 w-px bg-slate-200 sm:block" />

                        <div className="flex min-w-0 items-center gap-2.5">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                                <FileImage size={18} />
                            </div>

                            <div className="min-w-0">
                                <p className="truncate text-sm font-semibold text-slate-900">
                                    Print Preview
                                </p>

                                <p className="hidden text-[11px] text-slate-400 sm:block">
                                    A4 document
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Right */}
                    <div className="flex items-center gap-2">
                        {/* Save as PDF */}
                        <button
                            type="button"
                            onClick={handlePrint}
                            className="flex h-9 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-600 transition hover:bg-slate-50 hover:text-slate-900"
                        >
                            <Download size={15} />

                            <span className="hidden sm:inline">
                                Save as PDF
                            </span>

                            <span className="sm:hidden">
                                PDF
                            </span>
                        </button>

                        {/* Print */}
                        <button
                            type="button"
                            onClick={handlePrint}
                            className="flex h-9 items-center gap-2 rounded-lg bg-indigo-600 px-3 text-xs font-semibold text-white shadow-sm transition hover:bg-indigo-700"
                        >
                            <Printer size={15} />

                            <span>
                                Print
                            </span>
                        </button>
                    </div>
                </div>
            </header>

            {/* ==================================================
          PREVIEW AREA
          ================================================== */}

            <main className="print:bg-white">
                <div className="flex justify-center px-3 py-6 sm:px-6 sm:py-10 print:p-0">
                    <div className="relative">
                        {/* Preview label */}
                        <div className="mb-3 flex items-center justify-between px-1 print:hidden">
                            <span className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                                Preview
                            </span>

                            <span className="text-[11px] text-slate-400">
                                A4 · Portrait
                            </span>
                        </div>

                        {/* ==================================================
                A4 DOCUMENT
                ================================================== */}

                        <div className="print:m-0">
                            <A4Document>
                                {/* Header */}
                                <DocumentHeader
                                    schoolName={schoolName}
                                    nicCode={nicCode}
                                    email={email}
                                    udiseCode={udiseCode}
                                    showOrderDate={
                                        showOrderDate
                                    }
                                    orderNumber={orderNumber}
                                    date={date}
                                    subheading={subheading}
                                    schoolNameFont={
                                        schoolNameFont
                                    }
                                    infoRowFont={infoRowFont}
                                    orderDateFont={
                                        orderDateFont
                                    }
                                    subheadingFont={
                                        subheadingFont
                                    }
                                />

                                {/* Body */}
                                <DocumentBody>
                                    <ImageGridContent
                                        title={title}
                                        titleFont={titleFont}
                                        rows={grid.rows}
                                        columns={
                                            grid.columns
                                        }
                                    />
                                </DocumentBody>

                                {/* Footer */}
                                <DocumentFooter />
                            </A4Document>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}

export default PrintPreviewPage;