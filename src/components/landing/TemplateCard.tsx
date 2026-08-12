import { Link } from "react-router-dom";
import { FileText, Grid2X2, ArrowRight } from "lucide-react";

interface TemplateCardProps {
    title: string;
    description: string;
    type: "text" | "image-grid";
}

function TemplateCard({
    title,
    description,
    type,
}: TemplateCardProps) {
    const isText = type === "text";

    return (
        <article
            className={`group w-full max-w-[340px] overflow-hidden rounded-2xl border bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl ${isText
                    ? "border-indigo-100 hover:border-indigo-200"
                    : "border-amber-100 hover:border-amber-200"
                }`}
        >
            {/* Preview */}
            <div
                className={`relative flex h-48 items-center justify-center overflow-hidden ${isText
                        ? "bg-gradient-to-br from-indigo-100 via-indigo-50 to-white"
                        : "bg-gradient-to-br from-amber-100 via-orange-50 to-white"
                    }`}
            >
                <div
                    className={`absolute -right-10 -top-10 h-28 w-28 rounded-full blur-2xl ${isText ? "bg-indigo-200/60" : "bg-amber-200/60"
                        }`}
                />

                <div className="relative h-40 w-[105px] overflow-hidden rounded bg-white shadow-lg ring-1 ring-slate-200/80">
                    <div
                        className={`h-2 ${isText ? "bg-indigo-500" : "bg-amber-500"
                            }`}
                    />

                    <div className="border-b border-slate-100 px-3 py-3 text-center">
                        <div className="mx-auto h-1 w-14 rounded bg-slate-700" />
                        <div className="mx-auto mt-1.5 h-0.5 w-16 rounded bg-slate-200" />
                    </div>

                    {isText ? (
                        <div className="space-y-2 p-3">
                            <div className="h-1.5 w-12 rounded bg-indigo-200" />

                            <div className="space-y-1">
                                <div className="h-0.5 w-full rounded bg-slate-200" />
                                <div className="h-0.5 w-[90%] rounded bg-slate-200" />
                                <div className="h-0.5 w-[75%] rounded bg-slate-200" />
                            </div>

                            <div className="mt-3 h-1.5 w-10 rounded bg-indigo-100" />

                            <div className="space-y-1">
                                <div className="h-0.5 w-full rounded bg-slate-200" />
                                <div className="h-0.5 w-[85%] rounded bg-slate-200" />
                                <div className="h-0.5 w-[65%] rounded bg-slate-200" />
                            </div>
                        </div>
                    ) : (
                        <div className="grid grid-cols-3 gap-1 p-3">
                            {Array.from({ length: 12 }).map((_, index) => (
                                <div
                                    key={index}
                                    className={`aspect-square rounded-[2px] ${index % 3 === 0
                                            ? "bg-amber-200"
                                            : index % 3 === 1
                                                ? "bg-orange-100"
                                                : "bg-amber-100"
                                        }`}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Content */}
            <div className="p-5">
                <div className="flex items-start gap-3">
                    <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${isText
                                ? "bg-indigo-50 text-indigo-600"
                                : "bg-amber-50 text-amber-600"
                            }`}
                    >
                        {isText ? <FileText size={18} /> : <Grid2X2 size={18} />}
                    </div>

                    <div>
                        <h2 className="text-base font-semibold text-slate-900">
                            {title}
                        </h2>

                        <p className="mt-1 text-sm leading-5 text-slate-500">
                            {description}
                        </p>
                    </div>
                </div>

                <Link
                    to={`/template/${type}`}
                    className={`mt-5 flex min-h-10 items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold text-white transition ${isText
                            ? "bg-indigo-600 hover:bg-indigo-700"
                            : "bg-amber-500 hover:bg-amber-600"
                        }`}
                >
                    Use template

                    <ArrowRight
                        size={16}
                        className="transition-transform group-hover:translate-x-1"
                    />
                </Link>
            </div>
        </article>
    );
}

export default TemplateCard;