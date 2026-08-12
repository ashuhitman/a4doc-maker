import type { ReactNode } from "react";

interface A4DocumentProps {
    children: ReactNode;
}

function A4Document({
    children,
}: A4DocumentProps) {
    return (
        <div
            className="
        a4-document
        box-border
        flex
        h-[297mm]
        w-[210mm]
        min-h-[297mm]
        min-w-[210mm]
        max-h-[297mm]
        max-w-[210mm]
        flex-col
        overflow-hidden
        bg-white
      "
        >
            {children}
        </div>
    );
}

export default A4Document;