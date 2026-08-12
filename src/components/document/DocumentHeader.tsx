import { useEffect, useRef, useState } from "react";

import type { DocumentFont } from "../../features/imageGrid/imageGridSlice";

interface DocumentHeaderProps {
    schoolName: string;

    nicCode?: string;
    email?: string;
    udiseCode?: string;

    showOrderDate: boolean;
    orderNumber?: string;
    date?: string;

    subheading?: string;

    schoolNameFont: DocumentFont;
    infoRowFont: DocumentFont;
    orderDateFont: DocumentFont;
    subheadingFont: DocumentFont;
}

const fontClasses: Record<DocumentFont, string> = {
    sans: "font-sans",
    serif: "font-serif",
    mono: "font-mono",
};

function DocumentHeader({
    schoolName,
    nicCode,
    email,
    udiseCode,
    showOrderDate,
    orderNumber,
    date,
    subheading,
    schoolNameFont,
    infoRowFont,
    orderDateFont,
    subheadingFont,
}: DocumentHeaderProps) {
    const schoolNameRef = useRef<HTMLHeadingElement>(null);

    const [schoolFontSize, setSchoolFontSize] = useState(25);

    useEffect(() => {
        const element = schoolNameRef.current;

        if (!element) {
            return;
        }

        let fontSize = 25;

        element.style.fontSize = `${fontSize}px`;

        while (
            element.scrollWidth > element.clientWidth &&
            fontSize > 14
        ) {
            fontSize -= 0.5;
            element.style.fontSize = `${fontSize}px`;
        }

        setSchoolFontSize(fontSize);
    }, [schoolName, schoolNameFont]);

    return (
        <header className="shrink-0 px-[12mm] pt-[8mm] text-slate-900">
            {/* NIC / Email / UDISE */}
            <div
                className={`${fontClasses[infoRowFont]} flex items-center justify-center gap-6 border-b border-slate-300 pb-2 text-[11px] font-medium leading-none tracking-wide text-slate-700`}
            >
                {nicCode && (
                    <span>
                        NIC Code:{" "}
                        <strong className="font-semibold text-slate-900">
                            {nicCode}
                        </strong>
                    </span>
                )}

                {email && (
                    <span>
                        Email:{" "}
                        <strong className="font-semibold text-slate-900">
                            {email}
                        </strong>
                    </span>
                )}

                {udiseCode && (
                    <span>
                        UDISE Code:{" "}
                        <strong className="font-semibold text-slate-900">
                            {udiseCode}
                        </strong>
                    </span>
                )}
            </div>

            {/* School name */}
            <div className="mt-4 w-full overflow-hidden text-center">
                <h1
                    ref={schoolNameRef}
                    className={`${fontClasses[schoolNameFont]} whitespace-nowrap font-extrabold leading-none tracking-wide text-slate-950`}
                    style={{
                        fontSize: `${schoolFontSize}px`,
                    }}
                >
                    {schoolName}
                </h1>
            </div>

            {/* Order number / Date */}
            {showOrderDate && (
                <div
                    className={`${fontClasses[orderDateFont]} mt-5 grid grid-cols-2 border-t border-slate-200 pt-2 text-[11px] font-medium`}
                >
                    {/* Order number */}
                    <div className="min-w-0 pr-4 text-left">
                        <span>क्रमांक-</span>

                        {orderNumber && (
                            <span className="ml-1">
                                {orderNumber}
                            </span>
                        )}
                    </div>

                    {/* Date */}
                    <div className="min-w-0 text-right">
                        {date ? (
                            <span>
                                दिनांक-{" "}
                                <span className="ml-1">
                                    {date}
                                </span>
                            </span>
                        ) : (
                            <div className="ml-auto flex w-fit items-end gap-1">
                                <span>दिनांक-</span>

                                <span className="inline-block w-[35mm] border-b border-slate-500" />
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Optional subheading */}
            {subheading && (
                <div
                    className={`${fontClasses[subheadingFont]} mt-4 border-b border-slate-200 pb-2 text-center text-[13px] font-semibold`}
                >
                    {subheading}
                </div>
            )}
        </header>
    );
}

export default DocumentHeader;