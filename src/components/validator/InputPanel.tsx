"use client";

import { useEffect, useRef } from "react";
import { Play, RotateCcw, Sparkles, AlertCircle } from "lucide-react";
import {
  MAX_BATCH_ENTRIES,
  MAX_INPUT_BYTES,
  MAX_LINE_LENGTH,
} from "@/lib/parser/validate-batch";

interface InputPanelProps {
  rawInput: string;
  onInputChange: (value: string) => void;
  onValidate: () => void;
  onLoadSample: () => void;
  onRequestReset: () => void;
  confirmReset: boolean;
  onConfirmReset: () => void;
  onCancelReset: () => void;
  isValidating: boolean;
  errorMessage?: string;
}

export function InputPanel({
  rawInput,
  onInputChange,
  onValidate,
  onLoadSample,
  onRequestReset,
  confirmReset,
  onConfirmReset,
  onCancelReset,
  isValidating,
  errorMessage,
}: InputPanelProps) {
  const nonEmptyCount = rawInput
    .split(/\r?\n/)
    .filter((line) => line.trim().length > 0).length;
  const byteSize = new TextEncoder().encode(rawInput).length;
  const kbSize = (byteSize / 1024).toFixed(1);
  const overLengthLines = rawInput
    .split(/\r?\n/)
    .map((line, index) => ({ lineNumber: index + 1, length: line.length }))
    .filter((line) => line.length > MAX_LINE_LENGTH);
  const isOverLimit =
    nonEmptyCount > MAX_BATCH_ENTRIES ||
    byteSize > MAX_INPUT_BYTES ||
    overLengthLines.length > 0;
  const confirmButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (confirmReset) {
      confirmButtonRef.current?.focus();
    }
  }, [confirmReset]);

  return (
    <section
      aria-labelledby="input-panel-heading"
      className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2
            id="input-panel-heading"
            className="text-base font-semibold text-slate-900"
          >
            Batch Identifier Input
          </h2>
          <p className="mt-0.5 text-sm text-slate-500">
            Paste one CIN or LLPIN per line. Blank lines are ignored; duplicates
            and line numbers are preserved.
          </p>
        </div>

        <button
          type="button"
          onClick={onLoadSample}
          className="inline-flex items-center gap-1.5 self-start rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          <Sparkles className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
          Load sample batch
        </button>
      </div>

      <div className="mt-4">
        <label htmlFor="identifier-textarea" className="sr-only">
          CIN and LLPIN identifiers, one per line
        </label>
        <textarea
          id="identifier-textarea"
          rows={7}
          value={rawInput}
          onChange={(e) => onInputChange(e.target.value)}
          placeholder={`L17110MH1973PLC019786\nU12345DL2010PTC123456\nAAA-1234\nABC1234\nINVALID123`}
          spellCheck={false}
          autoComplete="off"
          onKeyDown={(event) => {
            if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
              event.preventDefault();
              if (!isOverLimit) onValidate();
            }
          }}
          aria-describedby="identifier-limit-summary"
          className="w-full rounded-lg border border-slate-300 bg-slate-50/50 p-3.5 font-mono text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/20"
        />

        <div
          id="identifier-limit-summary"
          className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500"
        >
          <div className="flex flex-wrap items-center gap-3">
            <span
              className={
                nonEmptyCount > MAX_BATCH_ENTRIES
                  ? "font-semibold text-rose-600"
                  : ""
              }
            >
              {nonEmptyCount} / {MAX_BATCH_ENTRIES} identifiers
            </span>
            <span aria-hidden="true">·</span>
            <span
              className={
                byteSize > MAX_INPUT_BYTES ? "font-semibold text-rose-600" : ""
              }
            >
              {kbSize} / 50.0 KB
            </span>
            <span aria-hidden="true">·</span>
            <span
              className={
                overLengthLines.length > 0 ? "font-semibold text-rose-600" : ""
              }
            >
              Max {MAX_LINE_LENGTH} chars/line
            </span>
          </div>

          <span className="text-slate-400">
            Examples: CIN (21 chars) · LLPIN (AAA-1234)
          </span>
        </div>
      </div>

      {errorMessage && (
        <div
          role="alert"
          className="mt-4 flex items-start gap-2.5 rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm text-rose-800"
        >
          <AlertCircle
            className="mt-0.5 h-4 w-4 shrink-0 text-rose-600"
            aria-hidden="true"
          />
          <span>{errorMessage}</span>
        </div>
      )}

      {overLengthLines.length > 0 && (
        <div
          role="alert"
          className="mt-4 flex items-start gap-2.5 rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm text-rose-800"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" aria-hidden="true" />
          <span>
            Line {overLengthLines[0].lineNumber} exceeds {MAX_LINE_LENGTH} characters
            ({overLengthLines[0].length} received).
            {overLengthLines.length > 1
              ? ` ${overLengthLines.length - 1} additional line(s) also exceed the limit.`
              : ""}
          </span>
        </div>
      )}

      {confirmReset && (
        <div
          role="alertdialog"
          aria-labelledby="confirm-reset-title"
          onKeyDown={(event) => {
            if (event.key === "Escape") onCancelReset();
          }}
          className="mt-4 flex flex-col gap-3 rounded-lg border border-amber-200 bg-amber-50 p-3.5 sm:flex-row sm:items-center sm:justify-between"
        >
          <p
            id="confirm-reset-title"
            className="text-sm text-amber-900"
          >
            Clear all entered identifiers and current validation results?
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onCancelReset}
              className="rounded-md border border-amber-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="button"
              ref={confirmButtonRef}
              onClick={onConfirmReset}
              className="rounded-md bg-rose-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-rose-700"
            >
              Yes, clear all
            </button>
          </div>
        </div>
      )}

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onValidate}
            disabled={isValidating || isOverLimit}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Play className="h-4 w-4" aria-hidden="true" />
            {isValidating ? "Validating..." : "Validate Identifiers"}
          </button>

          <button
            type="button"
            onClick={onRequestReset}
            disabled={rawInput.length === 0 && !confirmReset}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Reset
          </button>
        </div>
      </div>
    </section>
  );
}
