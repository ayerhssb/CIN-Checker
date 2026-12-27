"use client";

import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Copy,
  ShieldAlert,
} from "lucide-react";
import type { IdentifierResult } from "@/types/identifier";

interface ResultDetailsProps {
  result: IdentifierResult;
  onCopyText: (text: string, label: string) => void;
}

export function ResultDetails({ result, onCopyText }: ResultDetailsProps) {
  const { parsed, errors, warnings } = result;

  const summaryExplanation =
    result.status === "valid"
      ? warnings.length > 0
        ? "Passed structural validation with advisory warnings. Review the notes below."
        : "Passed all supported structural and reference-table checks."
      : result.status === "review_required"
        ? "Structurally plausible, but contains an unsupported, historical, or uncertain classification requiring manual review."
        : "Failed one or more structural or semantic validation checks.";

  const detailTextToCopy = JSON.stringify(
    {
      lineNumber: result.lineNumber,
      originalInput: result.originalInput,
      normalizedValue: result.normalizedValue,
      identifierType: result.identifierType,
      status: result.status,
      parsed: result.parsed,
      errors: result.errors,
      warnings: result.warnings,
      verification: result.verification,
    },
    null,
    2
  );

  return (
    <div className="space-y-4 rounded-lg border border-slate-200 bg-slate-50/80 p-4 text-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="font-medium text-slate-900">{summaryExplanation}</p>
          <p className="mt-1 break-words text-xs text-slate-500">
            Original input:{" "}
            <code className="break-all rounded bg-slate-200/70 px-1.5 py-0.5 font-mono text-slate-800">
              {result.originalInput}
            </code>{" "}
            · Normalized:{" "}
            <code className="break-all rounded bg-slate-200/70 px-1.5 py-0.5 font-mono text-slate-800">
              {result.normalizedValue || "—"}
            </code>
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            onCopyText(detailTextToCopy, `${result.normalizedValue || "row"} details`)
          }
          className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
        >
          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
          Copy details
        </button>
      </div>

      {/* Parsed fields — only show relevant fields for the identifier type */}
      {result.identifierType === "CIN" && (
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          <FieldBox label="Listing Status" value={parsed.listingStatus} />
          <FieldBox
            label="Industry Code (NIC 5-digit)"
            value={parsed.industryCode}
            mono
          />
          <FieldBox
            label="State / UT"
            value={
              parsed.stateCode
                ? parsed.stateName
                  ? `${parsed.stateCode} — ${parsed.stateName}`
                  : `${parsed.stateCode} (Unrecognized)`
                : undefined
            }
          />
          <FieldBox
            label="Incorporation Year"
            value={
              parsed.incorporationYear !== undefined
                ? String(parsed.incorporationYear)
                : undefined
            }
            mono
          />
          <FieldBox
            label="Ownership Code"
            value={
              parsed.ownershipCode
                ? `${parsed.ownershipCode}${parsed.ownershipDescription ? ` — ${parsed.ownershipDescription}` : ""}`
                : undefined
            }
          />
          <FieldBox
            label="Broad Company Type"
            value={parsed.broadCompanyType}
          />
          <FieldBox
            label="Government Ownership"
            value={parsed.governmentOwnership}
          />
          <FieldBox
            label="Registration Sequence"
            value={parsed.registrationNumber}
            mono
          />
        </div>
      )}

      {result.identifierType === "LLPIN" && (
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <FieldBox label="LLP Prefix" value={parsed.llpPrefix} mono />
          <FieldBox label="LLP Sequence" value={parsed.llpSequence} mono />
        </div>
      )}

      {errors.length > 0 && (
        <div className="rounded-lg border border-rose-200 bg-rose-50 p-3">
          <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-rose-800">
            <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
            Validation Errors ({errors.length})
          </div>
          <ul className="mt-1.5 list-inside list-disc space-y-1 text-xs text-rose-800">
            {errors.map((err, idx) => (
              <li key={idx}>{err}</li>
            ))}
          </ul>
        </div>
      )}

      {warnings.length > 0 && (
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-3">
          <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-amber-800">
            <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
            Warnings &amp; Review Notes ({warnings.length})
          </div>
          <ul className="mt-1.5 list-inside list-disc space-y-1 text-xs text-amber-900">
            {warnings.map((warn, idx) => (
              <li key={idx}>{warn}</li>
            ))}
          </ul>
        </div>
      )}

      {errors.length === 0 && warnings.length === 0 && (
        <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs text-emerald-800">
          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>No structural errors or warnings detected.</span>
        </div>
      )}

      <div className="flex items-start gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-600">
        <ShieldAlert
          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-500"
          aria-hidden="true"
        />
        <span>
          <strong>Verification Scope:</strong> Format &amp; structural check
          only. Live MCA verification was not performed.
        </span>
      </div>
    </div>
  );
}

function FieldBox({
  label,
  value,
  mono = false,
}: {
  label: string;
  value?: string;
  mono?: boolean;
}) {
  return (
    <div className="rounded-md border border-slate-200 bg-white px-3 py-2">
      <p className="text-[11px] font-medium uppercase tracking-wide text-slate-500">
        {label}
      </p>
      <p
        className={`mt-0.5 text-xs font-medium text-slate-900 ${
          mono ? "font-mono" : ""
        }`}
      >
        {value ?? "—"}
      </p>
    </div>
  );
}
