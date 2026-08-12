import {
    Download,
    Loader2,
    X,
} from "lucide-react";

import {
    useEffect,
    useRef,
    useState,
} from "react";

import html2canvas from "html2canvas";
import jsPDF from "jspdf";

import A4Document from "./A4Document";
import DocumentBody from "./DocumentBody";
import DocumentFooter from "./DocumentFooter";
import DocumentHeader from "./DocumentHeader";
import ImageGridContent from "./templates/ImageGridContent";

import type { DocumentFont } from "../../features/imageGrid/imageGridSlice";

interface PrintPreviewModalProps {
    open: boolean;
    onClose: () => void;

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

    rows: number;
    columns: number;
}

function PrintPreviewModal({
    open,
    onClose,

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

    rows,
    columns,
}: PrintPreviewModalProps) {
    const documentRef =
        useRef<HTMLDivElement>(null);

    const [downloading, setDownloading] =
        useState(false);

    /* ======================================================
       ESCAPE KEY
       ====================================================== */

    useEffect(() => {
        if (!open) {
            return;
        }

        const handleEscape = (
            event: KeyboardEvent,
        ) => {
            if (
                event.key === "Escape" &&
                !downloading
            ) {
                onClose();
            }
        };

        document.addEventListener(
            "keydown",
            handleEscape,
        );

        return () => {
            document.removeEventListener(
                "keydown",
                handleEscape,
            );
        };
    }, [
        open,
        downloading,
        onClose,
    ]);

    if (!open) {
        return null;
    }

    /* ======================================================
       DOWNLOAD PDF
       ====================================================== */

    const handleDownload = async (
        event: React.MouseEvent<HTMLButtonElement>,
    ) => {
        event.preventDefault();
        event.stopPropagation();

        if (downloading) {
            return;
        }

        const element =
            documentRef.current;

        if (!element) {
            return;
        }

        try {
            setDownloading(true);

            /*
             * Allow the browser to finish rendering.
             */
            await new Promise<void>(
                (resolve) => {
                    requestAnimationFrame(() => {
                        requestAnimationFrame(() => {
                            resolve();
                        });
                    });
                },
            );

            /*
             * Wait for images.
             */
            const images =
                element.querySelectorAll(
                    "img",
                );

            await Promise.all(
                Array.from(images).map(
                    (image) => {
                        if (image.complete) {
                            return Promise.resolve();
                        }

                        return new Promise<void>(
                            (resolve) => {
                                image.addEventListener(
                                    "load",
                                    () => resolve(),
                                    {
                                        once: true,
                                    },
                                );

                                image.addEventListener(
                                    "error",
                                    () => resolve(),
                                    {
                                        once: true,
                                    },
                                );
                            },
                        );
                    },
                ),
            );

            /*
             * Capture A4 document.
             */
            const canvas =
                await html2canvas(
                    element,
                    {
                        scale: 2,
                        backgroundColor:
                            "#ffffff",
                        useCORS: true,
                        allowTaint: true,
                        logging: false,
                        scrollX: 0,
                        scrollY: 0,
                    },
                );

            /*
             * Create A4 PDF.
             */
            const pdf = new jsPDF({
                orientation: "portrait",
                unit: "mm",
                format: "a4",
                compress: true,
            });

            const image =
                canvas.toDataURL(
                    "image/png",
                );

            pdf.addImage(
                image,
                "PNG",
                0,
                0,
                210,
                297,
                undefined,
                "FAST",
            );

            /*
             * Filename.
             */
            const safeName =
                schoolName
                    .trim()
                    .replace(
                        /[^a-zA-Z0-9\u0900-\u097F]+/g,
                        "-",
                    )
                    .replace(
                        /^-+|-+$/g,
                        "");

            const filename =
                `${safeName ||
                "document"
                }.pdf`;

            /*
             * Download.
             */
            const pdfBlob =
                pdf.output("blob");

            const url =
                URL.createObjectURL(
                    pdfBlob,
                );

            const link =
                document.createElement(
                    "a",
                );

            link.href = url;
            link.download =
                filename;

            document.body.appendChild(
                link,
            );

            link.click();

            link.remove();

            URL.revokeObjectURL(
                url,
            );
        } catch (error) {
            console.error(
                "PDF generation failed:",
                error,
            );
        } finally {
            setDownloading(false);
        }
    };

    return (
        <>
            {/* ==================================================
          BACKDROP
          ================================================== */}

            <div
                className="fixed inset-0 z-[100] bg-black/35"
                onMouseDown={(event) => {
                    if (
                        event.target ===
                        event.currentTarget
                    ) {
                        if (!downloading) {
                            onClose();
                        }
                    }
                }}
            />

            {/* ==================================================
          LEFT DRAWER
          ================================================== */}

            <aside
                className="fixed inset-y-0 left-0 z-[101] flex w-full flex-col bg-[#525659] shadow-2xl sm:w-[560px]"
                onSubmitCapture={(
                    event,
                ) => {
                    event.preventDefault();
                    event.stopPropagation();
                }}
            >
                {/* ==================================================
            HEADER
            ================================================== */}

                <header className="flex h-14 shrink-0 items-center justify-between bg-[#323639] px-3 text-white shadow-md sm:h-16 sm:px-5">
                    {/* Left */}
                    <div className="flex items-center gap-3">
                        <button
                            type="button"
                            onClick={(
                                event,
                            ) => {
                                event.preventDefault();
                                event.stopPropagation();

                                if (
                                    !downloading
                                ) {
                                    onClose();
                                }
                            }}
                            disabled={
                                downloading
                            }
                            className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-300 transition hover:bg-white/10 hover:text-white disabled:opacity-50"
                            aria-label="Close preview"
                        >
                            <X size={20} />
                        </button>

                        <div>
                            <p className="text-sm font-semibold">
                                Print Preview
                            </p>

                            <p className="text-[10px] text-slate-400">
                                A4 · Portrait
                            </p>
                        </div>
                    </div>

                    {/* Download */}
                    <button
                        type="button"
                        onClick={
                            handleDownload
                        }
                        disabled={
                            downloading
                        }
                        className="flex h-9 items-center gap-2 rounded-lg bg-indigo-500 px-3 text-xs font-semibold text-white shadow-sm transition hover:bg-indigo-400 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {downloading ? (
                            <>
                                <Loader2
                                    size={15}
                                    className="animate-spin"
                                />

                                <span>
                                    Creating PDF...
                                </span>
                            </>
                        ) : (
                            <>
                                <Download
                                    size={15}
                                />

                                <span>
                                    Download PDF
                                </span>
                            </>
                        )}
                    </button>
                </header>

                {/* ==================================================
            PREVIEW AREA
            ================================================== */}

                <main className="min-h-0 flex-1 overflow-auto">
                    <div className="flex min-h-full w-full justify-center px-4 py-8 sm:px-6 sm:py-10">
                        <div
                            ref={
                                documentRef
                            }
                            className="relative shrink-0 bg-white shadow-2xl shadow-black/40"
                        >
                            <A4Document>
                                <DocumentHeader
                                    schoolName={
                                        schoolName
                                    }
                                    nicCode={nicCode}
                                    email={email}
                                    udiseCode={
                                        udiseCode
                                    }
                                    showOrderDate={
                                        showOrderDate
                                    }
                                    orderNumber={
                                        orderNumber
                                    }
                                    date={date}
                                    subheading={
                                        subheading
                                    }
                                    schoolNameFont={
                                        schoolNameFont
                                    }
                                    infoRowFont={
                                        infoRowFont
                                    }
                                    orderDateFont={
                                        orderDateFont
                                    }
                                    subheadingFont={
                                        subheadingFont
                                    }
                                />

                                <DocumentBody>
                                    <ImageGridContent
                                        title={title}
                                        titleFont={
                                            titleFont
                                        }
                                        rows={rows}
                                        columns={
                                            columns
                                        }
                                    />
                                </DocumentBody>

                                <DocumentFooter />
                            </A4Document>
                        </div>
                    </div>
                </main>
            </aside>
        </>
    );
}

export default PrintPreviewModal;