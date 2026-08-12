interface DocumentFooterProps {
    designation?: string;
    organization?: string;
}

function DocumentFooter({
    designation = "Principal",
    organization = "PM SHRI GSSS Dhanau",
}: DocumentFooterProps) {
    return (
        <footer className="flex h-[40mm] shrink-0 items-end px-[12mm] pb-[10mm]">
            <div className="ml-auto w-[48mm] text-center text-slate-900">
                {/* Reserved seal / signature area */}
                <div className="relative h-[19mm]">
                    <div className="absolute inset-x-0 bottom-0 mx-auto h-[14mm] w-[14mm] rounded-full border border-dashed border-slate-300 opacity-40" />
                </div>

                {/* Principal */}
                <p className="font-serif text-[13px] font-bold italic leading-tight tracking-wide">
                    {designation}
                </p>

                {/* School name */}
                <p className="mt-1 font-serif text-[9px] font-semibold leading-tight tracking-wide text-slate-600">
                    {organization}
                </p>
            </div>
        </footer>
    );
}

export default DocumentFooter;