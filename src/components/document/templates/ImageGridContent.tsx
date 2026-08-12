import { ImagePlus, X } from "lucide-react";
import { useEffect } from "react";

import { useAppDispatch, useAppSelector } from "../../../app/hooks";



import type { DocumentFont } from "../../../features/imageGrid/imageGridSlice";
import { addImage, removeImageFromCell, removeImagesOutsideGrid } from "../../../features/images/imageSlice";

interface ImageGridContentProps {
    title?: string;
    titleFont: DocumentFont;
    rows: number;
    columns: number;
}

const fontClasses: Record<DocumentFont, string> = {
    sans: "font-sans",
    serif: "font-serif",
    mono: "font-mono",
};

function ImageGridContent({
    title,
    titleFont,
    rows,
    columns,
}: ImageGridContentProps) {
    const dispatch = useAppDispatch();

    const images = useAppSelector(
        (state) => state.images.images,
    );

    const totalCells = rows * columns;

    /*
     * Remove images that are outside the currently
     * selected grid.
     *
     * Example:
     * 4 × 4 → 2 × 2
     *
     * Images in cells 4–15 will be removed.
     */
    useEffect(() => {
        dispatch(removeImagesOutsideGrid(totalCells));
    }, [dispatch, totalCells]);

    /*
     * Find an image belonging to a particular cell.
     */
    const getImageForCell = (cellIndex: number) => {
        return images.find(
            (image) => image.cellIndex === cellIndex,
        );
    };

    /*
     * Upload image.
     */
    const handleUpload = (
        event: React.ChangeEvent<HTMLInputElement>,
        cellIndex: number,
    ) => {
        const file = event.target.files?.[0];

        if (!file) {
            return;
        }

        /*
         * Only allow image files.
         */
        if (!file.type.startsWith("image/")) {
            event.target.value = "";
            return;
        }

        /*
         * Create a temporary browser URL.
         *
         * This is stored as the current filePath.
         * Later this can be replaced with a permanent
         * IndexedDB/server/storage URL.
         */
        const filePath = URL.createObjectURL(file);

        dispatch(
            addImage({
                id: crypto.randomUUID(),
                cellIndex,
                filePath,
            }),
        );

        /*
         * Allows selecting the same image again.
         */
        event.target.value = "";
    };

    /*
     * Remove image from a cell.
     */
    const handleRemove = (cellIndex: number) => {
        const image = getImageForCell(cellIndex);

        if (!image) {
            return;
        }

        /*
         * Release the temporary object URL.
         */
        URL.revokeObjectURL(image.filePath);

        dispatch(removeImageFromCell(cellIndex));
    };

    return (
        <div className="flex h-full min-h-0 w-full flex-col">
            {/* ================================================== */}
            {/* TITLE */}
            {/* ================================================== */}

            {title && (
                <h2
                    className={`${fontClasses[titleFont]} mb-4 shrink-0 text-center text-[16px] font-bold leading-tight text-slate-900`}
                >
                    {title}
                </h2>
            )}

            {/* ================================================== */}
            {/* GRID */}
            {/* ================================================== */}

            <div className="min-h-0 w-full flex-1">
                <div
                    className="grid h-full w-full overflow-hidden rounded-sm border border-slate-300 bg-white"
                    style={{
                        gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
                        gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))`,
                    }}
                >
                    {Array.from({ length: totalCells }).map(
                        (_, cellIndex) => {
                            const image = getImageForCell(cellIndex);

                            return (
                                <div
                                    key={cellIndex}
                                    className="group relative min-h-0 min-w-0 overflow-hidden border border-slate-200 bg-white"
                                >
                                    {image ? (
                                        <>
                                            {/* ==================================================
                          IMAGE
                          ================================================== */}

                                            <img
                                                src={image.filePath}
                                                alt={`Image ${cellIndex + 1}`}
                                                className="block h-full w-full object-cover"
                                            />

                                            {/* Subtle hover overlay */}
                                            <div className="pointer-events-none absolute inset-0 bg-black/0 transition-colors duration-150 group-hover:bg-black/5" />

                                            {/* ==================================================
                          REMOVE BUTTON
                          ================================================== */}

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    handleRemove(cellIndex)
                                                }
                                                className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-black/60 text-white opacity-0 shadow-sm transition-all duration-150 hover:bg-red-600 group-hover:opacity-100"
                                                aria-label={`Remove image ${cellIndex + 1
                                                    }`}
                                            >
                                                <X
                                                    size={15}
                                                    strokeWidth={2}
                                                />
                                            </button>
                                        </>
                                    ) : (
                                        /* ==================================================
                                           EMPTY CELL
                                           ================================================== */

                                        <label className="group/upload flex h-full w-full cursor-pointer flex-col items-center justify-center gap-2 bg-slate-50 text-slate-400 transition-all duration-150 hover:bg-indigo-50 hover:text-indigo-500">
                                            {/* Upload icon */}
                                            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white shadow-sm transition-all duration-150 group-hover/upload:border-indigo-300 group-hover/upload:shadow">
                                                <ImagePlus
                                                    size={19}
                                                    strokeWidth={1.8}
                                                />
                                            </span>

                                            {/* Upload text */}
                                            <span className="text-[9px] font-medium tracking-wide">
                                                Upload image
                                            </span>

                                            {/* File input */}
                                            <input
                                                type="file"
                                                accept="image/*"
                                                className="hidden"
                                                onChange={(event) =>
                                                    handleUpload(
                                                        event,
                                                        cellIndex,
                                                    )
                                                }
                                            />
                                        </label>
                                    )}
                                </div>
                            );
                        },
                    )}
                </div>
            </div>
        </div>
    );
}

export default ImageGridContent;