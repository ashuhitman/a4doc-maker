function Navbar() {
    return (
        <header className="border-b border-slate-200 bg-white">
            <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:h-16 sm:px-6 lg:px-8">
                <div className="flex min-w-0 items-center gap-2.5">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-900 text-xs font-bold text-white sm:h-9 sm:w-9 sm:text-sm">
                        A4
                    </div>

                    <span className="truncate text-base font-semibold tracking-tight text-slate-900 sm:text-lg">
                        A4 DocMaker
                    </span>
                </div>

                <p className="hidden text-xs text-slate-500 sm:block sm:text-sm">
                    Private · Browser-based
                </p>
            </div>
        </header>
    );
}

export default Navbar;