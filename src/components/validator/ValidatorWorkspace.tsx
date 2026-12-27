"use client";

import { useState, useMemo, useEffect, useCallback } from "react";
import { CheckCircle2, AlertCircle } from "lucide-react";
import type {
  IdentifierResult,
  IdentifierType,
  ValidationStatus,
} from "@/types/identifier";
import {
  calculateBatchSummary,
  validateBatch,
} from "@/lib/parser/validate-batch";
import { generateCsvExport } from "@/lib/export/export-csv";
import { generateJsonExport } from "@/lib/export/export-json";
import { InputPanel } from "./InputPanel";
import { SummaryCards } from "./SummaryCards";
import { ResultFilters, type SortOption } from "./ResultFilters";
import { ResultsTable } from "./ResultsTable";
import { EmptyState } from "./EmptyState";

const SAMPLE_BATCH = [
  "L17110MH1973PLC019786",
  "U12345DL2010PTC123456",
  "U12345OR1995PTC001234",
  "U12345MH2018OPC000111",
  "AAA-1234",
  "ABC1234",
  "L17110MH0000PLC019786",
  "INVALID123",
].join("\n");

interface ToastState {
  type: "success" | "error";
  message: string;
}

export function ValidatorWorkspace() {
  const [rawInput, setRawInput] = useState("");
  const [results, setResults] = useState<IdentifierResult[] | null>(null);
  const [inputError, setInputError] = useState<string | undefined>(undefined);
  const [isValidating, setIsValidating] = useState(false);
  const [isDirty, setIsDirty] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | ValidationStatus>(
    "all"
  );
  const [typeFilter, setTypeFilter] = useState<"all" | IdentifierType>("all");
  const [sortBy, setSortBy] = useState<SortOption>("line");
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set());

  const [confirmReset, setConfirmReset] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3500);
    return () => clearTimeout(timer);
  }, [toast]);

  const showToast = useCallback((type: "success" | "error", message: string) => {
    setToast({ type, message });
  }, []);

  const handleValidate = useCallback(() => {
    setConfirmReset(false);
    if (rawInput.trim().length === 0) {
      setInputError(
        "Please enter at least one CIN or LLPIN identifier to validate."
      );
      setResults(null);
      setIsDirty(false);
      return;
    }

    setIsValidating(true);
    setInputError(undefined);

    const batch = validateBatch(rawInput);
    if (batch.limitError) {
      setInputError(batch.limitError);
      setResults(null);
    } else {
      setResults(batch.results);
      setExpandedIds(new Set());
      setIsDirty(false);
    }

    setIsValidating(false);
  }, [rawInput]);

  const handleLoadSample = useCallback(() => {
    setIsDirty(results !== null && rawInput !== SAMPLE_BATCH);
    setRawInput(SAMPLE_BATCH);
    setInputError(undefined);
    setConfirmReset(false);
  }, [rawInput, results]);

  const performReset = useCallback(() => {
    setRawInput("");
    setResults(null);
    setInputError(undefined);
    setSearchQuery("");
    setStatusFilter("all");
    setTypeFilter("all");
    setSortBy("line");
    setExpandedIds(new Set());
    setConfirmReset(false);
    setIsDirty(false);
  }, []);

  const handleRequestReset = useCallback(() => {
    const isSubstantial =
      rawInput.trim().length > 80 || (results !== null && results.length > 3);
    if (isSubstantial) {
      setConfirmReset(true);
    } else {
      performReset();
    }
  }, [rawInput, results, performReset]);

  const handleToggleExpand = useCallback((id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const handleCopyText = useCallback(
    async (text: string, label: string) => {
      try {
        if (!navigator?.clipboard?.writeText) {
          throw new Error("Clipboard API unavailable");
        }
        await navigator.clipboard.writeText(text);
        showToast("success", `Copied ${label} to clipboard.`);
      } catch {
        showToast(
          "error",
          "Could not access clipboard. Please copy manually."
        );
      }
    },
    [showToast]
  );

  const summary = useMemo(
    () => calculateBatchSummary(results ?? []),
    [results]
  );

  const filteredAndSortedResults = useMemo(() => {
    if (!results) return [];

    const query = searchQuery.trim().toLowerCase();
    const filtered = results.filter((item) => {
      if (statusFilter !== "all" && item.status !== statusFilter) {
        return false;
      }
      if (typeFilter !== "all" && item.identifierType !== typeFilter) {
        return false;
      }
      if (query.length > 0) {
        const haystack = [
          item.normalizedValue,
          item.originalInput,
          item.parsed.stateName ?? "",
          item.parsed.stateCode ?? "",
          item.parsed.ownershipCode ?? "",
          item.parsed.ownershipDescription ?? "",
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(query)) {
          return false;
        }
      }
      return true;
    });

    const sorted = [...filtered];
    sorted.sort((a, b) => {
      if (sortBy === "identifier") {
        return a.normalizedValue.localeCompare(b.normalizedValue);
      }
      if (sortBy === "status") {
        return a.status.localeCompare(b.status);
      }
      if (sortBy === "type") {
        return a.identifierType.localeCompare(b.identifierType);
      }
      if (sortBy === "year") {
        const ya = a.parsed.incorporationYear ?? Number.MAX_SAFE_INTEGER;
        const yb = b.parsed.incorporationYear ?? Number.MAX_SAFE_INTEGER;
        return ya - yb;
      }
      return a.lineNumber - b.lineNumber;
    });

    return sorted;
  }, [results, searchQuery, statusFilter, typeFilter, sortBy]);

  const handleCopyAllNormalized = useCallback(() => {
    if (isDirty) return;
    const text = filteredAndSortedResults
      .map((r) => r.normalizedValue)
      .filter(Boolean)
      .join("\n");
    if (!text) return;
    void handleCopyText(
      text,
      `${filteredAndSortedResults.length} normalized identifier(s)`
    );
  }, [filteredAndSortedResults, handleCopyText, isDirty]);

  const downloadFile = useCallback(
    (content: string, filename: string, mimeType: string) => {
      try {
        const blob = new Blob([content], { type: mimeType });
        const url = URL.createObjectURL(blob);
        const anchor = document.createElement("a");
        anchor.href = url;
        anchor.download = filename;
        document.body.appendChild(anchor);
        anchor.click();
        document.body.removeChild(anchor);
        URL.revokeObjectURL(url);
        showToast("success", `Exported ${filename}.`);
      } catch {
        showToast("error", `Failed to export ${filename}.`);
      }
    },
    [showToast]
  );

  const handleExportCsv = useCallback(() => {
    if (!results || filteredAndSortedResults.length === 0 || isDirty) return;
    const csv = generateCsvExport(filteredAndSortedResults);
    downloadFile(
      csv,
      "filesure-validation-results.csv",
      "text/csv;charset=utf-8;"
    );
  }, [results, filteredAndSortedResults, isDirty, downloadFile]);

  const handleExportJson = useCallback(() => {
    if (!results || filteredAndSortedResults.length === 0 || isDirty) return;
    const json = generateJsonExport(filteredAndSortedResults);
    downloadFile(
      json,
      "filesure-validation-results.json",
      "application/json;charset=utf-8;"
    );
  }, [results, filteredAndSortedResults, isDirty, downloadFile]);

  const handleResetFilters = useCallback(() => {
    setSearchQuery("");
    setStatusFilter("all");
    setTypeFilter("all");
    setSortBy("line");
  }, []);

  return (
    <div className="space-y-6">
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed bottom-4 left-4 right-4 z-50 flex items-center gap-2 rounded-lg border px-4 py-3 text-sm font-medium shadow-lg sm:left-auto sm:right-5 ${
            toast.type === "success"
              ? "border-emerald-200 bg-emerald-50 text-emerald-800"
              : "border-rose-200 bg-rose-50 text-rose-800"
          }`}
        >
          {toast.type === "success" ? (
            <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
          ) : (
            <AlertCircle className="h-4 w-4 text-rose-600" aria-hidden="true" />
          )}
          <span>{toast.message}</span>
        </div>
      )}

      <InputPanel
        rawInput={rawInput}
        onInputChange={(val) => {
          setRawInput(val);
          setIsDirty(results !== null);
          if (inputError) setInputError(undefined);
        }}
        onValidate={handleValidate}
        onLoadSample={handleLoadSample}
        onRequestReset={handleRequestReset}
        confirmReset={confirmReset}
        onConfirmReset={performReset}
        onCancelReset={() => setConfirmReset(false)}
        isValidating={isValidating}
        errorMessage={inputError}
      />

      {results === null ? (
        <EmptyState variant="initial" />
      ) : (
        <div className="space-y-4">
          {isDirty && (
            <div
              role="status"
              className="flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3.5 py-3 text-sm text-amber-900"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                The batch text changed. These results are from the previous validation.
                Validate again to refresh and enable exports.
              </span>
            </div>
          )}

          <SummaryCards summary={summary} />

          <ResultFilters
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            statusFilter={statusFilter}
            onStatusFilterChange={setStatusFilter}
            typeFilter={typeFilter}
            onTypeFilterChange={setTypeFilter}
            sortBy={sortBy}
            onSortChange={setSortBy}
            onCopyAllNormalized={handleCopyAllNormalized}
            onExportCsv={handleExportCsv}
            onExportJson={handleExportJson}
            filteredCount={filteredAndSortedResults.length}
            totalCount={results.length}
            isDirty={isDirty}
          />

          {filteredAndSortedResults.length === 0 ? (
            <EmptyState
              variant="no_matches"
              onResetFilters={handleResetFilters}
            />
          ) : (
            <ResultsTable
              results={filteredAndSortedResults}
              expandedIds={expandedIds}
              onToggleExpand={handleToggleExpand}
              onCopyText={handleCopyText}
            />
          )}
        </div>
      )}
    </div>
  );
}
