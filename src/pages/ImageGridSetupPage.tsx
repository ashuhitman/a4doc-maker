import { ArrowLeft, Check, Grid2X2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { useAppDispatch, useAppSelector } from "../app/hooks";
import {
    setDate,
    setEmail,
    setGrid,
    setInfoRowFont,
    setNicCode,
    setOrderDateFont,
    setOrderNumber,
    setSchoolName,
    setSchoolNameFont,
    setShowOrderDate,
    setSubheading,
    setSubheadingFont,
    setTitle,
    setTitleFont,
    setUdiseCode,
    type DocumentFont,
    type GridSize,
} from "../features/imageGrid/imageGridSlice";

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

function ImageGridSetupPage() {
    const navigate = useNavigate();
    const dispatch = useAppDispatch();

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
    } = useAppSelector((state) => state.imageGrid);

    const isSelected = (option: GridSize) => {
        return (
            option.rows === grid.rows &&
            option.columns === grid.columns
        );
    };

    const handleGenerate = () => {
        if (!schoolName.trim()) {
            return;
        }

        navigate("/document/image-grid");
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-amber-50">
            {/* ================================================== */}
            {/* TOP NAVIGATION */}
            {/* ================================================== */}

            <header className="sticky top-0 z-10 border-b border-slate-200/80 bg-white/90 backdrop-blur">
                <div className="mx-auto flex h-14 max-w-4xl items-center px-4 sm:h-16 sm:px-6">
                    <button
                        type="button"
                        onClick={() => navigate("/")}
                        className="inline-flex min-h-10 items-center gap-2 rounded-lg px-3 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
                    >
                        <ArrowLeft size={17} />
                        Back
                    </button>

                    <div className="ml-3 flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-100 text-amber-600">
                            <Grid2X2 size={17} />
                        </div>

                        <span className="text-sm font-semibold text-slate-800">
                            Image Grid
                        </span>
                    </div>
                </div>
            </header>

            {/* ================================================== */}
            {/* MAIN */}
            {/* ================================================== */}

            <main className="mx-auto max-w-3xl px-4 py-7 sm:px-6 sm:py-10">
                {/* Page heading */}
                <div className="mb-7">
                    <div className="inline-flex rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700">
                        Template setup
                    </div>

                    <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                        Set up your image grid
                    </h1>

                    <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">
                        Enter the information for your document and choose
                        the image arrangement.
                    </p>
                </div>

                <div className="space-y-5">
                    {/* ================================================== */}
                    {/* HEADER INFORMATION */}
                    {/* ================================================== */}

                    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                        <div>
                            <h2 className="text-base font-bold tracking-tight text-slate-900">
                                Header Information
                            </h2>

                            <p className="mt-1 text-xs leading-5 text-slate-400">
                                These details will appear in the document header.
                            </p>
                        </div>

                        <div className="mt-5 space-y-5">
                            {/* School name */}
                            <div>
                                <label
                                    htmlFor="schoolName"
                                    className="mb-2 block text-sm font-medium text-slate-700"
                                >
                                    School name
                                    <span className="ml-1 text-red-500">*</span>
                                </label>

                                <input
                                    id="schoolName"
                                    type="text"
                                    value={schoolName}
                                    onChange={(event) =>
                                        dispatch(setSchoolName(event.target.value))
                                    }
                                    placeholder="Enter school name"
                                    className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50"
                                />
                            </div>

                            {/* School name font */}
                            <div>
                                <label
                                    htmlFor="schoolNameFont"
                                    className="mb-2 block text-sm font-medium text-slate-700"
                                >
                                    School name font
                                </label>

                                <select
                                    id="schoolNameFont"
                                    value={schoolNameFont}
                                    onChange={(event) =>
                                        dispatch(
                                            setSchoolNameFont(
                                                event.target.value as DocumentFont,
                                            ),
                                        )
                                    }
                                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50"
                                >
                                    {fontOptions.map((font) => (
                                        <option
                                            key={font.value}
                                            value={font.value}
                                        >
                                            {font.label}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* NIC / UDISE / Email */}
                            <div className="grid gap-5 sm:grid-cols-3">
                                {/* NIC Code */}
                                <div>
                                    <label
                                        htmlFor="nicCode"
                                        className="mb-2 block text-sm font-medium text-slate-700"
                                    >
                                        NIC Code
                                    </label>

                                    <input
                                        id="nicCode"
                                        type="text"
                                        value={nicCode}
                                        onChange={(event) =>
                                            dispatch(setNicCode(event.target.value))
                                        }
                                        placeholder="NIC Code"
                                        className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50"
                                    />
                                </div>

                                {/* UDISE Code */}
                                <div>
                                    <label
                                        htmlFor="udiseCode"
                                        className="mb-2 block text-sm font-medium text-slate-700"
                                    >
                                        UDISE Code
                                    </label>

                                    <input
                                        id="udiseCode"
                                        type="text"
                                        value={udiseCode}
                                        onChange={(event) =>
                                            dispatch(setUdiseCode(event.target.value))
                                        }
                                        placeholder="UDISE Code"
                                        className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50"
                                    />
                                </div>

                                {/* Email */}
                                <div>
                                    <label
                                        htmlFor="email"
                                        className="mb-2 block text-sm font-medium text-slate-700"
                                    >
                                        Email
                                    </label>

                                    <input
                                        id="email"
                                        type="email"
                                        value={email}
                                        onChange={(event) =>
                                            dispatch(setEmail(event.target.value))
                                        }
                                        placeholder="School email"
                                        className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50"
                                    />
                                </div>
                            </div>

                            {/* Information row font */}
                            <div>
                                <label
                                    htmlFor="infoRowFont"
                                    className="mb-2 block text-sm font-medium text-slate-700"
                                >
                                    NIC / Email / UDISE font
                                </label>

                                <select
                                    id="infoRowFont"
                                    value={infoRowFont}
                                    onChange={(event) =>
                                        dispatch(
                                            setInfoRowFont(
                                                event.target.value as DocumentFont,
                                            ),
                                        )
                                    }
                                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50"
                                >
                                    {fontOptions.map((font) => (
                                        <option
                                            key={font.value}
                                            value={font.value}
                                        >
                                            {font.label}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Order / Date toggle */}
                            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                                <label className="flex cursor-pointer items-start gap-3">
                                    <input
                                        type="checkbox"
                                        checked={showOrderDate}
                                        onChange={(event) =>
                                            dispatch(
                                                setShowOrderDate(event.target.checked),
                                            )
                                        }
                                        className="mt-0.5 h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                                    />

                                    <div>
                                        <p className="text-sm font-medium text-slate-700">
                                            Add क्रमांक and दिनांक
                                        </p>

                                        <p className="mt-1 text-xs leading-5 text-slate-400">
                                            Show the order number and date row in the
                                            document header.
                                        </p>
                                    </div>
                                </label>
                            </div>

                            {/* Order / Date */}
                            {showOrderDate && (
                                <>
                                    <div className="grid gap-5 sm:grid-cols-2">
                                        {/* Order number */}
                                        <div>
                                            <label
                                                htmlFor="orderNumber"
                                                className="mb-2 block text-sm font-medium text-slate-700"
                                            >
                                                Order number
                                            </label>

                                            <input
                                                id="orderNumber"
                                                type="text"
                                                value={orderNumber}
                                                onChange={(event) =>
                                                    dispatch(
                                                        setOrderNumber(event.target.value),
                                                    )
                                                }
                                                placeholder="Order number"
                                                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50"
                                            />

                                            <p className="mt-1.5 text-xs text-slate-400">
                                                You can edit the complete order number.
                                            </p>
                                        </div>

                                        {/* Date */}
                                        <div>
                                            <label
                                                htmlFor="date"
                                                className="mb-2 block text-sm font-medium text-slate-700"
                                            >
                                                Date
                                            </label>

                                            <input
                                                id="date"
                                                type="text"
                                                value={date}
                                                onChange={(event) =>
                                                    dispatch(setDate(event.target.value))
                                                }
                                                placeholder="e.g. 12/08/2026"
                                                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50"
                                            />
                                        </div>
                                    </div>

                                    {/* Order / Date font */}
                                    <div>
                                        <label
                                            htmlFor="orderDateFont"
                                            className="mb-2 block text-sm font-medium text-slate-700"
                                        >
                                            क्रमांक / दिनांक font
                                        </label>

                                        <select
                                            id="orderDateFont"
                                            value={orderDateFont}
                                            onChange={(event) =>
                                                dispatch(
                                                    setOrderDateFont(
                                                        event.target.value as DocumentFont,
                                                    ),
                                                )
                                            }
                                            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50"
                                        >
                                            {fontOptions.map((font) => (
                                                <option
                                                    key={font.value}
                                                    value={font.value}
                                                >
                                                    {font.label}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </>
                            )}

                            {/* Subheading */}
                            <div>
                                <label
                                    htmlFor="subheading"
                                    className="mb-2 block text-sm font-medium text-slate-700"
                                >
                                    Subheading
                                    <span className="ml-1 text-xs font-normal text-slate-400">
                                        Optional
                                    </span>
                                </label>

                                <input
                                    id="subheading"
                                    type="text"
                                    value={subheading}
                                    onChange={(event) =>
                                        dispatch(setSubheading(event.target.value))
                                    }
                                    placeholder="Enter subheading"
                                    className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50"
                                />
                            </div>

                            {/* Subheading font */}
                            <div>
                                <label
                                    htmlFor="subheadingFont"
                                    className="mb-2 block text-sm font-medium text-slate-700"
                                >
                                    Subheading font
                                </label>

                                <select
                                    id="subheadingFont"
                                    value={subheadingFont}
                                    onChange={(event) =>
                                        dispatch(
                                            setSubheadingFont(
                                                event.target.value as DocumentFont,
                                            ),
                                        )
                                    }
                                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50"
                                >
                                    {fontOptions.map((font) => (
                                        <option
                                            key={font.value}
                                            value={font.value}
                                        >
                                            {font.label}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    </section>

                    {/* ================================================== */}
                    {/* DOCUMENT TITLE */}
                    {/* ================================================== */}

                    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                        <div>
                            <h2 className="text-base font-bold tracking-tight text-slate-900">
                                Document Title
                            </h2>

                            <p className="mt-1 text-xs leading-5 text-slate-400">
                                The title will appear above the image grid.
                            </p>
                        </div>

                        <div className="mt-5 space-y-5">
                            {/* Title */}
                            <div>
                                <label
                                    htmlFor="title"
                                    className="mb-2 block text-sm font-medium text-slate-700"
                                >
                                    Title
                                    <span className="ml-1 text-xs font-normal text-slate-400">
                                        Optional
                                    </span>
                                </label>

                                <input
                                    id="title"
                                    type="text"
                                    value={title}
                                    onChange={(event) =>
                                        dispatch(setTitle(event.target.value))
                                    }
                                    placeholder="Enter document title"
                                    className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50"
                                />
                            </div>

                            {/* Title font */}
                            <div>
                                <label
                                    htmlFor="titleFont"
                                    className="mb-2 block text-sm font-medium text-slate-700"
                                >
                                    Title font
                                </label>

                                <select
                                    id="titleFont"
                                    value={titleFont}
                                    onChange={(event) =>
                                        dispatch(
                                            setTitleFont(
                                                event.target.value as DocumentFont,
                                            ),
                                        )
                                    }
                                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50"
                                >
                                    {fontOptions.map((font) => (
                                        <option
                                            key={font.value}
                                            value={font.value}
                                        >
                                            {font.label}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    </section>

                    {/* ================================================== */}
                    {/* IMAGE GRID */}
                    {/* ================================================== */}

                    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                        <div>
                            <h2 className="text-base font-bold tracking-tight text-slate-900">
                                Image Grid
                            </h2>

                            <p className="mt-1 text-xs leading-5 text-slate-400">
                                Choose how many rows and columns your document
                                should contain.
                            </p>
                        </div>

                        <div className="mt-5 grid grid-cols-3 gap-3 sm:grid-cols-4">
                            {gridOptions.map((option) => {
                                const selected = isSelected(option);

                                return (
                                    <button
                                        key={`${option.rows}-${option.columns}`}
                                        type="button"
                                        onClick={() => dispatch(setGrid(option))}
                                        className={`relative rounded-xl border p-3 transition ${selected
                                                ? "border-indigo-500 bg-indigo-50 shadow-sm ring-2 ring-indigo-100"
                                                : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50"
                                            }`}
                                    >
                                        {selected && (
                                            <span className="absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-full bg-indigo-600 text-white">
                                                <Check size={12} strokeWidth={2.5} />
                                            </span>
                                        )}

                                        <div
                                            className="mx-auto grid aspect-square w-full max-w-[76px] gap-1 rounded-md bg-slate-100 p-1"
                                            style={{
                                                gridTemplateRows: `repeat(${option.rows}, minmax(0, 1fr))`,
                                                gridTemplateColumns: `repeat(${option.columns}, minmax(0, 1fr))`,
                                            }}
                                        >
                                            {Array.from({
                                                length: option.rows * option.columns,
                                            }).map((_, index) => (
                                                <span
                                                    key={index}
                                                    className={`rounded-[2px] transition ${selected
                                                            ? "bg-indigo-400"
                                                            : "bg-slate-300"
                                                        }`}
                                                />
                                            ))}
                                        </div>

                                        <p
                                            className={`mt-2 text-center text-xs font-semibold ${selected
                                                    ? "text-indigo-700"
                                                    : "text-slate-600"
                                                }`}
                                        >
                                            {option.rows} × {option.columns}
                                        </p>
                                    </button>
                                );
                            })}
                        </div>
                    </section>

                    {/* ================================================== */}
                    {/* CREATE DOCUMENT */}
                    {/* ================================================== */}

                    <div className="sticky bottom-0 -mx-4 border-t border-slate-200 bg-white/95 p-4 backdrop-blur sm:static sm:mx-0 sm:border-0 sm:bg-transparent sm:p-0">
                        <button
                            type="button"
                            disabled={!schoolName.trim()}
                            onClick={handleGenerate}
                            className="w-full rounded-xl bg-indigo-600 px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            Create Document
                        </button>
                    </div>
                </div>
            </main>
        </div>
    );
}

export default ImageGridSetupPage;