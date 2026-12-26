import type { RuntimeMode } from "@/lib/types";

type HeaderProps = {
  mode: RuntimeMode;
};

export function Header({ mode }: HeaderProps) {
  const live = mode === "live";

  return (
    <header className="border-b border-[#d9e1e8] bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-start gap-3">
          <div className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-xl bg-[#0f5f8a] text-sm font-semibold text-white">
            ST
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0f766e]">
              Workforce training
            </p>
            <h1 className="text-lg font-semibold tracking-tight text-[#12202e] sm:text-xl">
              SOP-to-Training Micro-Coach
            </h1>
          </div>
        </div>
        <div
          className={`inline-flex w-fit items-center rounded-full border px-3 py-1 text-xs font-medium ${
            live
              ? "border-emerald-200 bg-emerald-50 text-emerald-800"
              : "border-amber-200 bg-amber-50 text-amber-900"
          }`}
        >
          {live
            ? "Live LLM Mode"
            : "Interactive Demo Mode (set GEMINI_API_KEY or OPENAI_API_KEY for live LLM)"}
        </div>
      </div>
    </header>
  );
}
