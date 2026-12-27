"use client";

import { Fragment } from "react";
import { ChevronDown, ChevronUp, Copy } from "lucide-react";
import type { IdentifierResult } from "@/types/identifier";
import { StatusBadge, TypeBadge } from "./StatusBadge";
import { ResultDetails } from "./ResultDetails";
import { ResultCard } from "./ResultCard";

interface ResultsTableProps {
  results: IdentifierResult[];
  expandedIds: Set<string>;
  onToggleExpand: (id: string) => void;
  onCopyText: (text: string, label: string) => void;
}

export function ResultsTable({
  results,
  expandedIds,
  onToggleExpand,
  onCopyText,
}: ResultsTableProps) {
  return (
    <>
      {/* Mobile / Small tablet card layout */}
      <div className="space-y-3 lg:hidden">
        {results.map((result) => (
          <ResultCard
            key={result.id}
            result={result}
            isExpanded={expandedIds.has(result.id)}
            onToggleExpand={() => onToggleExpand(result.id)}
            onCopyText={onCopyText}
          />
        ))}
      </div>

      {/* Desktop compact table */}
      <div className="hidden overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs lg:block">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <th scope="col" className="px-4 py-3">
                  #
                </th>
                <th scope="col" className="px-4 py-3">
                  Identifier
                </th>
                <th scope="col" className="px-4 py-3">
                  Type
                </th>
                <th scope="col" className="px-4 py-3">
                  Status
                </th>
                <th scope="col" className="px-4 py-3">
                  Listing
                </th>
                <th scope="col" className="px-4 py-3">
                  State
                </th>
                <th scope="col" className="px-4 py-3">
                  Year
                </th>
                <th scope="col" className="px-4 py-3">
                  Company Type
                </th>
                <th scope="col" className="px-4 py-3 text-right">
                  Details
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {results.map((result) => {
                const isExpanded = expandedIds.has(result.id);
                return (
                  <Fragment key={result.id}>
                    <tr className="transition-colors hover:bg-slate-50/80">
                      <td className="whitespace-nowrap px-4 py-3 text-xs font-medium text-slate-500">
                        {result.lineNumber}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3">
                        <div className="flex items-center gap-1.5">
                          <span className="font-mono text-xs font-semibold text-slate-900">
                            {result.normalizedValue || "—"}
                          </span>
                          {result.normalizedValue && (
                            <button
                              type="button"
                              aria-label={`Copy ${result.normalizedValue}`}
                              onClick={() =>
                                onCopyText(
                                  result.normalizedValue,
                                  result.normalizedValue
                                )
                              }
                              className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                            >
                              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          )}
                        </div>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3">
                        <TypeBadge type={result.identifierType} />
                      </td>
                      <td className="whitespace-nowrap px-4 py-3">
                        <StatusBadge status={result.status} />
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-xs text-slate-700">
                        {result.parsed.listingStatus ?? "—"}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-xs text-slate-700">
                        {result.parsed.stateName ??
                          result.parsed.stateCode ??
                          "—"}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 font-mono text-xs text-slate-700">
                        {result.parsed.incorporationYear ?? "—"}
                      </td>
                      <td className="max-w-[220px] truncate px-4 py-3 text-xs text-slate-700">
                        {result.parsed.ownershipDescription ?? "—"}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-right">
                        <button
                          type="button"
                          aria-expanded={isExpanded}
                          onClick={() => onToggleExpand(result.id)}
                          className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50"
                        >
                          {isExpanded ? (
                            <>
                              Hide{" "}
                              <ChevronUp
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                            </>
                          ) : (
                            <>
                              View{" "}
                              <ChevronDown
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                            </>
                          )}
                        </button>
                      </td>
                    </tr>

                    {isExpanded && (
                      <tr>
                        <td colSpan={9} className="bg-slate-50/40 px-4 py-3">
                          <ResultDetails
                            result={result}
                            onCopyText={onCopyText}
                          />
                        </td>
                      </tr>
                    )}
                  </Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
