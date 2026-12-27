"use client";

import { ChevronDown, ChevronUp, Copy } from "lucide-react";
import type { IdentifierResult } from "@/types/identifier";
import { StatusBadge, TypeBadge } from "./StatusBadge";
import { ResultDetails } from "./ResultDetails";

interface ResultCardProps {
  result: IdentifierResult;
  isExpanded: boolean;
  onToggleExpand: () => void;
  onCopyText: (text: string, label: string) => void;
}

export function ResultCard({
  result,
  isExpanded,
  onToggleExpand,
  onCopyText,
}: ResultCardProps) {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-slate-400">
              #{result.lineNumber}
            </span>
            <TypeBadge type={result.identifierType} />
            <StatusBadge status={result.status} />
          </div>

          <div className="mt-2 flex min-w-0 items-start gap-2">
            <p className="min-w-0 break-all font-mono text-sm font-semibold text-slate-900">
              {result.normalizedValue || "—"}
            </p>
            {result.normalizedValue && (
              <button
                type="button"
                aria-label={`Copy ${result.normalizedValue}`}
                onClick={() =>
                  onCopyText(result.normalizedValue, result.normalizedValue)
                }
                className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        <button
          type="button"
          aria-expanded={isExpanded}
          onClick={onToggleExpand}
          className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
        >
          {isExpanded ? (
            <>
              Hide <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
            </>
          ) : (
            <>
              Details <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
            </>
          )}
        </button>
      </div>

      {result.identifierType === "CIN" && (
        <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5 border-t border-slate-100 pt-3 text-xs">
          <div>
            <dt className="text-slate-400">Listing</dt>
            <dd className="font-medium text-slate-700">
              {result.parsed.listingStatus ?? "—"}
            </dd>
          </div>
          <div>
            <dt className="text-slate-400">State</dt>
            <dd className="font-medium text-slate-700">
              {result.parsed.stateName ?? result.parsed.stateCode ?? "—"}
            </dd>
          </div>
          <div>
            <dt className="text-slate-400">Year</dt>
            <dd className="font-medium text-slate-700">
              {result.parsed.incorporationYear ?? "—"}
            </dd>
          </div>
          <div>
            <dt className="text-slate-400">Company Type</dt>
            <dd className="break-words font-medium text-slate-700">
              {result.parsed.ownershipDescription ?? "—"}
            </dd>
          </div>
        </dl>
      )}

      {isExpanded && (
        <div className="mt-3 border-t border-slate-100 pt-3">
          <ResultDetails result={result} onCopyText={onCopyText} />
        </div>
      )}
    </article>
  );
}
