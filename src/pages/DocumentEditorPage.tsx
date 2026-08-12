import {
    ArrowLeft,
    Check,
    ChevronDown,
    FileImage,
    Grid3X3,
    Printer,
    Type,
} from "lucide-react";

import {
    useEffect,
    useRef,
    useState,
} from "react";

import { useNavigate } from "react-router-dom";

import {
    useAppDispatch,
    useAppSelector,
} from "../app/hooks";

import A4Document from "../components/document/A4Document";
import DocumentBody from "../components/document/DocumentBody";
import DocumentFooter from "../components/document/DocumentFooter";
import DocumentHeader from "../components/document/DocumentHeader";
import ImageGridContent from "../components/document/templates/ImageGridContent";

import {
    setGrid,
    setInfoRowFont,
    setOrderDateFont,
    setSchoolNameFont,
    setSubheadingFont,
    setTitleFont,
    type DocumentFont,
    type GridSize,
} from "../features/imageGrid/imageGridSlice";

/* =========================================================
   GRID OPTIONS
   ========================================================= */

const gridOptions: GridSize[] = [
    { rows: 1, columns: 1 },

    { rows: 2, columns: 2 },

    { rows: 2, columns: 3 },
    { rows: 3, columns: 2 },

    { rows: 2, columns: 4 },
    { rows: 4, columns: 2 },

    { rows: 2, columns: 5 },
    { rows: 5, columns: 2 },

    { rows: 3, columns: 3 },

    { rows: 3, columns: 4 },
    { rows: 4, columns: 3 },

    { rows: 4, columns: 4 },
];

/* =========================================================
   GRID SELECTOR
   ========================================================= */

interface GridSelectorProps {
    grid: GridSize;
    options: GridSize[];
    onChange: (grid: GridSize) => void;
}

function GridSelector({
    grid,
    options,
    onChange,
}: GridSelectorProps) {
    const [open, setOpen] = useState(false);

    const dropdownRef =
        useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (
            event: MouseEvent,
        ) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(
                    event.target as Node,
                )
            ) {
                setOpen(false);
            }
        };

        document.addEventListener(
            "mousedown",
            handleClickOutside,
        );

        return () => {
            document.removeEventListener(
                "mousedown",
                handleClickOutside,
            );
        };
    }, []);

    useEffect(() => {
        if (!open) return;

        const handleEscape = (
            event: KeyboardEvent,
        ) => {
            if (event.key === "Escape") {
                setOpen(false);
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
    }, [open]);

    return (
        <div
            ref={dropdownRef}
            className="relative"
        >
            {/* Trigger */}

            <button
                type="button"
                onClick={() =>
                    setOpen((value) => !value)
                }
                aria-expanded={open}
                className={`flex h-10 cursor-pointer items-center gap-2 rounded-xl border bg-white px-3 shadow-sm transition-all ${open
                        ? "border-indigo-400 ring-4 ring-indigo-50"
                        : "border-slate-200 hover:border-slate-300 hover:shadow"
                    }`}
            >
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                    <Grid3X3 size={15} />
                </span>

                <span className="text-xs font-semibold text-slate-700">
                    {grid.rows} × {grid.columns}
                </span>

                <ChevronDown
                    size={14}
                    className={`ml-1 text-slate-400 transition-transform ${open ? "rotate-180" : ""
                        }`}
                />
            </button>

            {/* Dropdown */}

            {open && (
                <div
                    role="listbox"
                    className="absolute left-1/2 top-full z-50 mt-2 w-[280px] -translate-x-1/2 overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-xl shadow-slate-900/10"
                >
                    <div className="px-3 pb-2 pt-1">
                        <p className="text-xs font-bold text-slate-800">
                            Grid Layout
                        </p>

                        <p className="mt-0.5 text-[10px] text-slate-400">
                            Choose rows and columns
                        </p>
                    </div>

                    <div className="grid grid-cols-3 gap-1">
                        {options.map((option) => {
                            const selected =
                                option.rows === grid.rows &&
                                option.columns ===
                                grid.columns;

                            return (
                                <button
                                    key={`${option.rows}x${option.columns}`}
                                    type="button"
                                    role="option"
                                    aria-selected={selected}
                                    onClick={() => {
                                        onChange(option);
                                        setOpen(false);
                                    }}
                                    className={`group relative cursor-pointer rounded-xl p-2.5 text-center transition ${selected
                                            ? "bg-indigo-50"
                                            : "hover:bg-slate-50"
                                        }`}
                                >
                                    {selected && (
                                        <span className="absolute right-1.5 top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-indigo-600 text-white">
                                            <Check
                                                size={10}
                                                strokeWidth={3}
                                            />
                                        </span>
                                    )}

                                    <div
                                        className={`mx-auto grid h-12 w-12 gap-[2px] rounded-md p-1 ${selected
                                                ? "bg-indigo-100"
                                                : "bg-slate-100 group-hover:bg-slate-200"
                                            }`}
                                        style={{
                                            gridTemplateRows: `repeat(${option.rows}, minmax(0, 1fr))`,
                                            gridTemplateColumns: `repeat(${option.columns}, minmax(0, 1fr))`,
                                        }}
                                    >
                                        {Array.from({
                                            length:
                                                option.rows *
                                                option.columns,
                                        }).map((_, index) => (
                                            <span
                                                key={index}
                                                className={`rounded-[1px] ${selected
                                                        ? "bg-indigo-400"
                                                        : "bg-slate-300"
                                                    }`}
                                            />
                                        ))}
                                    </div>

                                    <p
                                        className={`mt-1.5 text-[10px] font-semibold ${selected
                                                ? "text-indigo-700"
                                                : "text-slate-500"
                                            }`}
                                    >
                                        {option.rows} ×{" "}
                                        {option.columns}
                                    </p>
                                </button>
                            );
                        })}
                    </div>
                </div>
            )}
        </div>
    );
}

/* =========================================================
   FONT SELECTOR
   ========================================================= */

interface FontSelectorProps {
    schoolNameFont: DocumentFont;
    infoRowFont: DocumentFont;
    orderDateFont: DocumentFont;
    subheadingFont: DocumentFont;
    titleFont: DocumentFont;

    onSchoolNameFontChange: (
        font: DocumentFont,
    ) => void;

    onInfoRowFontChange: (
        font: DocumentFont,
    ) => void;

    onOrderDateFontChange: (
        font: DocumentFont,
    ) => void;

    onSubheadingFontChange: (
        font: DocumentFont,
    ) => void;

    onTitleFontChange: (
        font: DocumentFont,
    ) => void;
}

const fontOptions: {
    value: DocumentFont;
    label: string;
}[] = [
        {
            value: "sans",
            label: "Sans Serif",
        },
        {
            value: "serif",
            label: "Serif",
        },
        {
            value: "mono",
            label: "Monospace",
        },
    ];

function FontSelector({
    schoolNameFont,
    infoRowFont,
    orderDateFont,
    subheadingFont,
    titleFont,
    onSchoolNameFontChange,
    onInfoRowFontChange,
    onOrderDateFontChange,
    onSubheadingFontChange,
    onTitleFontChange,
}: FontSelectorProps) {
    const [open, setOpen] = useState(false);

    const dropdownRef =
        useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (
            event: MouseEvent,
        ) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(
                    event.target as Node,
                )
            ) {
                setOpen(false);
            }
        };

        document.addEventListener(
            "mousedown",
            handleClickOutside,
        );

        return () => {
            document.removeEventListener(
                "mousedown",
                handleClickOutside,
            );
        };
    }, []);

    useEffect(() => {
        if (!open) return;

        const handleEscape = (
            event: KeyboardEvent,
        ) => {
            if (event.key === "Escape") {
                setOpen(false);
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
    }, [open]);

    const renderFontOptions = (
        currentFont: DocumentFont,
        onChange: (
            font: DocumentFont,
        ) => void,
    ) => {
        return (
            <div className="grid grid-cols-3 gap-1">
                {fontOptions.map((font) => {
                    const selected =
                        currentFont === font.value;

                    return (
                        <button
                            key={font.value}
                            type="button"
                            onClick={() =>
                                onChange(font.value)
                            }
                            className={`relative cursor-pointer rounded-lg px-2 py-2 text-[10px] font-medium transition ${selected
                                    ? "bg-indigo-50 text-indigo-700"
                                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
                                }`}
                        >
                            {selected && (
                                <span className="absolute right-1 top-1">
                                    <Check
                                        size={9}
                                        strokeWidth={3}
                                    />
                                </span>
                            )}

                            <span
                                className={
                                    font.value === "serif"
                                        ? "font-serif"
                                        : font.value === "mono"
                                            ? "font-mono"
                                            : "font-sans"
                                }
                            >
                                Aa
                            </span>

                            <span className="mt-0.5 block truncate">
                                {font.label}
                            </span>
                        </button>
                    );
                })}
            </div>
        );
    };

    return (
        <div
            ref={dropdownRef}
            className="relative"
        >
            <button
                type="button"
                onClick={() =>
                    setOpen((value) => !value)
                }
                aria-expanded={open}
                className={`flex h-10 cursor-pointer items-center gap-2 rounded-xl border bg-white px-3 shadow-sm transition-all ${open
                        ? "border-indigo-400 ring-4 ring-indigo-50"
                        : "border-slate-200 hover:border-slate-300 hover:shadow"
                    }`}
            >
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-violet-50 text-violet-600">
                    <Type size={15} />
                </span>

                <span className="text-xs font-semibold text-slate-700">
                    Font
                </span>

                <ChevronDown
                    size={14}
                    className={`ml-1 text-slate-400 transition-transform ${open ? "rotate-180" : ""
                        }`}
                />
            </button>

            {open && (
                <div className="absolute left-1/2 top-full z-50 mt-2 w-[330px] -translate-x-1/2 overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-xl shadow-slate-900/10">
                    <div className="px-3 pb-2 pt-1">
                        <p className="text-xs font-bold text-slate-800">
                            Document Fonts
                        </p>

                        <p className="mt-0.5 text-[10px] text-slate-400">
                            Customize each section
                        </p>
                    </div>

                    <div className="space-y-1">
                        <div className="rounded-xl p-2">
                            <p className="mb-2 text-[10px] font-semibold text-slate-600">
                                School Name
                            </p>

                            {renderFontOptions(
                                schoolNameFont,
                                onSchoolNameFontChange,
                            )}
                        </div>

                        <div className="rounded-xl p-2">
                            <p className="mb-2 text-[10px] font-semibold text-slate-600">
                                NIC / Email / UDISE
                            </p>

                            {renderFontOptions(
                                infoRowFont,
                                onInfoRowFontChange,
                            )}
                        </div>

                        <div className="rounded-xl p-2">
                            <p className="mb-2 text-[10px] font-semibold text-slate-600">
                                क्रमांक / दिनांक
                            </p>

                            {renderFontOptions(
                                orderDateFont,
                                onOrderDateFontChange,
                            )}
                        </div>

                        <div className="rounded-xl p-2">
                            <p className="mb-2 text-[10px] font-semibold text-slate-600">
                                Subheading
                            </p>

                            {renderFontOptions(
                                subheadingFont,
                                onSubheadingFontChange,
                            )}
                        </div>

                        <div className="rounded-xl p-2">
                            <p className="mb-2 text-[10px] font-semibold text-slate-600">
                                Title
                            </p>

                            {renderFontOptions(
                                titleFont,
                                onTitleFontChange,
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

/* =========================================================
   DOCUMENT CONTENT
   ========================================================= */

interface DocumentContentProps {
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

function DocumentContent({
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
}: DocumentContentProps) {
    return (
        <A4Document>
            {/* HEADER */}

            <DocumentHeader
                schoolName={schoolName}
                nicCode={nicCode}
                email={email}
                udiseCode={udiseCode}
                showOrderDate={showOrderDate}
                orderNumber={orderNumber}
                date={date}
                subheading={subheading}
                schoolNameFont={schoolNameFont}
                infoRowFont={infoRowFont}
                orderDateFont={orderDateFont}
                subheadingFont={subheadingFont}
            />

            {/* BODY */}

            <DocumentBody>
                <ImageGridContent
                    title={title}
                    titleFont={titleFont}
                    rows={rows}
                    columns={columns}
                />
            </DocumentBody>

            {/* FOOTER */}

            <DocumentFooter />
        </A4Document>
    );
}

/* =========================================================
   DOCUMENT EDITOR PAGE
   ========================================================= */

function DocumentEditorPage() {
    const navigate = useNavigate();

    const dispatch =
        useAppDispatch();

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

    /* ======================================================
       A4 DIMENSIONS
       ====================================================== */

    const A4_WIDTH = 210;
    const A4_HEIGHT = 297;

    const [pageScale, setPageScale] =
        useState(1);

    /* ======================================================
       RESPONSIVE A4 SCALE
       ====================================================== */

    useEffect(() => {
        const updateScale = () => {
            const viewportWidth =
                window.innerWidth;

            const horizontalPadding =
                viewportWidth < 640
                    ? 24
                    : 64;

            const a4WidthPx =
                A4_WIDTH * 3.779527559;

            const availableWidth =
                viewportWidth -
                horizontalPadding;

            const scale = Math.min(
                1,
                availableWidth /
                a4WidthPx,
            );

            setPageScale(scale);
        };

        updateScale();

        window.addEventListener(
            "resize",
            updateScale,
        );

        return () => {
            window.removeEventListener(
                "resize",
                updateScale,
            );
        };
    }, []);

    const a4WidthPx =
        A4_WIDTH * 3.779527559;

    const a4HeightPx =
        A4_HEIGHT * 3.779527559;

    const scaledWidth =
        a4WidthPx * pageScale;

    const scaledHeight =
        a4HeightPx * pageScale;

    /* ======================================================
       DOCUMENT PROPS
       ====================================================== */

    const documentProps = {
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
        rows: grid.rows,
        columns: grid.columns,
    };

    return (
        <div className="document-editor-page min-h-screen overflow-x-hidden bg-slate-100">

            {/* ==================================================
          EDITOR LAYER
          ================================================== */}

            <div className="editor-layer">

                {/* ==================================================
            TOOLBAR
            ================================================== */}

                <header className="editor-toolbar sticky top-0 z-30 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur">
                    <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-3 sm:px-6">

                        {/* LEFT */}

                        <div className="flex min-w-0 items-center gap-2 sm:gap-3">

                            {/* BACK */}

                            <button
                                type="button"
                                onClick={() =>
                                    navigate(
                                        "/template/image-grid",
                                    )
                                }
                                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50 hover:text-slate-900"
                            >
                                <ArrowLeft size={17} />
                            </button>

                            <div className="hidden h-7 w-px bg-slate-200 sm:block" />

                            <div className="flex min-w-0 items-center gap-2">
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                                    <FileImage size={18} />
                                </div>

                                <div className="hidden sm:block">
                                    <p className="text-sm font-semibold text-slate-900">
                                        Image Grid
                                    </p>

                                    <p className="text-[11px] text-slate-400">
                                        Document editor
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* CENTER CONTROLS */}

                        <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-2 sm:flex">

                            <GridSelector
                                grid={grid}
                                options={gridOptions}
                                onChange={(newGrid) =>
                                    dispatch(
                                        setGrid(newGrid),
                                    )
                                }
                            />

                            <FontSelector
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
                                titleFont={titleFont}
                                onSchoolNameFontChange={(
                                    font,
                                ) =>
                                    dispatch(
                                        setSchoolNameFont(
                                            font,
                                        ),
                                    )
                                }
                                onInfoRowFontChange={(
                                    font,
                                ) =>
                                    dispatch(
                                        setInfoRowFont(
                                            font,
                                        ),
                                    )
                                }
                                onOrderDateFontChange={(
                                    font,
                                ) =>
                                    dispatch(
                                        setOrderDateFont(
                                            font,
                                        ),
                                    )
                                }
                                onSubheadingFontChange={(
                                    font,
                                ) =>
                                    dispatch(
                                        setSubheadingFont(
                                            font,
                                        ),
                                    )
                                }
                                onTitleFontChange={(
                                    font,
                                ) =>
                                    dispatch(
                                        setTitleFont(font),
                                    )
                                }
                            />
                        </div>

                        {/* RIGHT */}

                        <div className="flex items-center gap-2">

                            <span className="hidden text-xs text-slate-400 sm:inline">
                                A4
                            </span>

                            {/* PRINT */}

                            <button
                                type="button"
                                onClick={() =>
                                    window.print()
                                }
                                className="editor-print-button flex h-9 cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-600 transition hover:bg-slate-50 hover:text-slate-900"
                            >
                                <Printer size={15} />

                                <span className="hidden sm:inline">
                                    Print
                                </span>
                            </button>
                        </div>
                    </div>
                </header>

                {/* ==================================================
            EDITOR WORKSPACE
            ================================================== */}

                <main className="editor-workspace min-h-[calc(100vh-4rem)] w-full overflow-x-hidden">

                    <div className="flex w-full justify-center px-3 py-6 sm:px-8 sm:py-10 lg:py-12">

                        <div
                            className="relative shrink-0"
                            style={{
                                width: `${scaledWidth}px`,
                                height: `${scaledHeight}px`,
                            }}
                        >

                            {/* A4 EDITOR PAGE */}

                            <div
                                className="absolute left-0 top-0"
                                style={{
                                    width: `${a4WidthPx}px`,
                                    height: `${a4HeightPx}px`,
                                    transform: `scale(${pageScale})`,
                                    transformOrigin:
                                        "top left",
                                }}
                            >
                                <DocumentContent
                                    {...documentProps}
                                />
                            </div>
                        </div>
                    </div>
                </main>
            </div>

            {/* ==================================================
          PRINT LAYER

          HIDDEN ON SCREEN.

          SHOWN ONLY DURING PRINT.
          ================================================== */}

            <div className="print-layer hidden">

                <div
                    className="
            print-a4-page
            m-0
            h-[297mm]
            w-[210mm]
            min-h-[297mm]
            min-w-[210mm]
            max-h-[297mm]
            max-w-[210mm]
            overflow-hidden
            bg-white
            p-0
          "
                >
                    <DocumentContent
                        {...documentProps}
                    />
                </div>
            </div>
        </div>
    );
}

export default DocumentEditorPage;