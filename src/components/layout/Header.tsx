import { ShieldCheck, Lock } from "lucide-react";

export function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-4 lg:px-8">
        <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-900 text-white shadow-sm sm:h-10 sm:w-10">
            <ShieldCheck className="h-5 w-5 text-blue-400" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <span className="text-base font-bold tracking-tight text-slate-900 sm:text-lg">
                FileSure
              </span>
              <span className="rounded-md bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-blue-700 ring-1 ring-inset ring-blue-700/15 sm:text-xs">
                CIN / LLPIN Checker
              </span>
            </div>
            <p className="hidden text-xs text-slate-500 sm:block">
              Structural &amp; format validation for Indian corporate identifiers
            </p>
          </div>
        </div>

        <div className="hidden items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600 md:flex">
          <Lock className="h-3.5 w-3.5 shrink-0 text-slate-500" aria-hidden="true" />
          <span>Format only · Local processing</span>
        </div>
      </div>
    </header>
  );
}
