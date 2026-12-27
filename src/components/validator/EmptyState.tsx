import { FileSearch, SearchX } from "lucide-react";

interface EmptyStateProps {
  variant: "initial" | "no_matches";
  onResetFilters?: () => void;
}

export function EmptyState({ variant, onResetFilters }: EmptyStateProps) {
  if (variant === "no_matches") {
    return (
      <div className="rounded-xl border border-slate-200 bg-white px-6 py-12 text-center shadow-xs">
        <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-slate-100 text-slate-500">
          <SearchX className="h-5 w-5" aria-hidden="true" />
        </div>
        <h3 className="mt-3 text-sm font-semibold text-slate-900">
          No matching results
        </h3>
        <p className="mt-1 text-sm text-slate-500">
          Try adjusting your search query, status filter, or identifier type filter.
        </p>
        {onResetFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-4 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            Clear filters
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-10 text-center">
      <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-blue-50 text-blue-600">
        <FileSearch className="h-5 w-5" aria-hidden="true" />
      </div>
      <h3 className="mt-3 text-sm font-semibold text-slate-900">
        Ready to validate CIN and LLPIN batches
      </h3>
      <p className="mx-auto mt-1 max-w-lg text-sm text-slate-500">
        Paste one or more identifiers above and click{" "}
        <span className="font-medium text-slate-700">Validate Identifiers</span>{" "}
        or load the sample batch to inspect structural parsing, state codes,
        ownership categories, and exportable compliance reports.
      </p>

      <div className="mx-auto mt-6 grid max-w-2xl gap-3 text-left sm:grid-cols-2">
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            CIN (21 characters)
          </p>
          <p className="mt-1 font-mono text-sm font-medium text-slate-900">
            L17110MH1973PLC019786
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Listing · Industry (5) · State (2) · Year (4) · Ownership (3) · Seq (6)
          </p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            LLPIN (Conventional format)
          </p>
          <p className="mt-1 font-mono text-sm font-medium text-slate-900">
            AAA-1234
          </p>
          <p className="mt-1 text-xs text-slate-500">
            3 uppercase letters + hyphen + 4 digits (compact AAA1234 normalized with warning)
          </p>
        </div>
      </div>
    </div>
  );
}
