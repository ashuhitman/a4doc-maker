import { Plus, Sparkles, UserRound } from "lucide-react";

import Navbar from "../components/landing/Navbar";
import TemplateCard from "../components/landing/TemplateCard";

function HomePage() {
    return (
        <div className="flex min-h-screen flex-col bg-slate-50 bg-gradient-to-br from-indigo-50 via-white to-amber-50">
            <Navbar />

            <main className="flex-1">
                {/* Compact Hero */}
                <section className="mx-auto max-w-5xl px-4 pb-7 pt-10 text-center sm:px-6 sm:pt-12">
                    <div className="inline-flex items-center gap-1.5 rounded-full border border-indigo-100 bg-white/80 px-3 py-1.5 text-xs font-medium text-indigo-600 shadow-sm">
                        <Sparkles size={13} />
                        A4 Document Creator
                    </div>

                    <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                        Create your document
                    </h1>

                    <p className="mt-2 text-sm text-slate-500">
                        Choose a template to get started.
                    </p>
                </section>

                {/* Templates */}
                <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
                    <div className="flex flex-wrap justify-center gap-5">
                        {/* <TemplateCard
                            title="Text Document"
                            description="Create a structured A4 document."
                            type="text"
                        /> */}

                        <TemplateCard
                            title="Image Grid"
                            description="Arrange images in an A4 grid."
                            type="image-grid"
                        />

                        <div className="flex w-full max-w-[340px] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 bg-white/60 p-6 text-center transition hover:border-indigo-200 hover:bg-white">
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-50 to-amber-50 text-slate-400">
                                <Plus size={21} />
                            </div>

                            <h2 className="mt-3 text-base font-semibold text-slate-600">
                                More templates
                            </h2>

                            <p className="mt-1 max-w-[220px] text-sm leading-5 text-slate-400">
                                More formats coming soon.
                            </p>
                        </div>
                    </div>
                </section>
            </main>

            {/* Footer */}
            <footer className="border-t border-slate-200/80 bg-white/70 mt-auto">
                <div className="mx-auto flex max-w-6xl flex-col items-center px-4 py-5 text-center">
                    <p className="text-xs text-slate-400">
                        Your documents stay in your browser and are never stored.
                    </p>

                    <div className="mt-2 flex flex-wrap items-center justify-center gap-2 text-xs text-slate-500">
                        <UserRound size={13} />

                        <span>
                            Crafted with care by{" "}
                            <span className="font-medium text-slate-700">
                                Ashutosh Singh
                            </span>
                        </span>

                        <span className="text-slate-300">·</span>

                        <span>Basic Computer Instructor</span>
                    </div>
                </div>
            </footer>
        </div>
    );
}

export default HomePage;