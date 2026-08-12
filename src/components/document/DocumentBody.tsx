import type { ReactNode } from "react";

interface DocumentBodyProps {
    children: ReactNode;
}

function DocumentBody({ children }: DocumentBodyProps) {
    return (
        <main className="min-h-0 flex-1 overflow-hidden px-[12mm] py-[8mm]">
            {children}
        </main>
    );
}

export default DocumentBody;