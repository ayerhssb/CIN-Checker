"use client";

import { Search, Copy, Download, FileJson } from "lucide-react";
import type { IdentifierType, ValidationStatus } from "@/types/identifier";

export type SortOption =
  | "line"
  | "identifier"
  | "status"
  | "type"
  | "year";

interface ResultFiltersProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  statusFilter: "all" | ValidationStatus;
  onStatusFilterChange: (value: "all" | ValidationStatus) => void;
  typeFilter: "all" | IdentifierType;
  onTypeFilterChange: (value: "all" | IdentifierType) => void;
  sortBy: SortOption;
  onSortChange: (value: SortOption) => void;
  onCopyAllNormalized: () => void;
  onExportCsv: () => void;
  onExportJson: () => void;
  filteredCount: number;
  totalCount: number;
  isDirty?: boolean;
}

export function ResultFilters({
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  typeFilter,
  onTypeFilterChange,
  sortBy,
  onSortChange,
  onCopyAllNormalized,
  onExportCsv,
  onExportJson,
  filteredCount,
  totalCount,
  isDirty = false,
}: ResultFiltersProps) {
  const statusButtons: Array<{
    value: "all" | ValidationStatus;
    label: string;
  }> = [
    { value: "all", label: "All" },
    { value: "valid", label: "Valid" },
    { value: "invalid", label: "Invalid" },
    { value: "review_required", label: "Review required" },
  ];

  return (
    <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        {/* Search */}
        <div className="relative flex-1 lg:max-w-sm">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <label htmlFor="results-search" className="sr-only">
            Search identifiers, state, or ownership
          </label>
          <input
            id="results-search"
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search identifier, state, or company type..."
            className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
          />
        </div>

        {/* Copy & Export controls */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onCopyAllNormalized}
            disabled={filteredCount === 0 || isDirty}
            title={isDirty ? "Validate the updated input before copying" : undefined}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            Copy filtered
          </button>

          <button
            type="button"
            onClick={onExportCsv}
            disabled={totalCount === 0 || isDirty}
            title={isDirty ? "Validate the updated input before exporting" : "Export currently filtered results"}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Export CSV
          </button>

          <button
            type="button"
            onClick={onExportJson}
            disabled={totalCount === 0 || isDirty}
            title={isDirty ? "Validate the updated input before exporting" : "Export currently filtered results"}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <FileJson className="h-3.5 w-3.5" aria-hidden="true" />
            Export JSON
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-3 border-t border-slate-100 pt-3 sm:flex-row sm:items-center sm:justify-between">
        {/* Status filter pills */}
        <div
          role="group"
          aria-label="Filter by validation status"
          className="flex flex-wrap items-center gap-1.5"
        >
          {statusButtons.map((btn) => {
            const active = statusFilter === btn.value;
            return (
              <button
                key={btn.value}
                type="button"
                aria-pressed={active}
                onClick={() => onStatusFilterChange(btn.value)}
                className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                  active
                    ? "bg-slate-900 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {btn.label}
              </button>
            );
          })}
        </div>

        {/* Type filter, sort, and count */}
        <div className="flex flex-wrap items-center gap-2.5">
          <label htmlFor="type-filter" className="sr-only">
            Filter by identifier type
          </label>
          <select
            id="type-filter"
            value={typeFilter}
            onChange={(e) =>
              onTypeFilterChange(e.target.value as "all" | IdentifierType)
            }
            className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 focus:border-blue-600 focus:outline-none"
          >
            <option value="all">All types</option>
            <option value="CIN">CIN only</option>
            <option value="LLPIN">LLPIN only</option>
            <option value="UNKNOWN">Unknown only</option>
          </select>

          <label htmlFor="sort-select" className="sr-only">
            Sort results
          </label>
          <select
            id="sort-select"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
            className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 focus:border-blue-600 focus:outline-none"
          >
            <option value="line">Sort: Line order</option>
            <option value="identifier">Sort: Identifier (A–Z)</option>
            <option value="status">Sort: Status</option>
            <option value="type">Sort: Type</option>
            <option value="year">Sort: Incorporation year</option>
          </select>

          <span className="text-xs text-slate-500">
            Showing {filteredCount} of {totalCount}
          </span>
        </div>
      </div>
    </div>
  );
}
