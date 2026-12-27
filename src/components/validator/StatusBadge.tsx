import { CheckCircle2, XCircle, AlertTriangle } from "lucide-react";
import type { IdentifierType, ValidationStatus } from "@/types/identifier";

export function StatusBadge({ status }: { status: ValidationStatus }) {
  if (status === "valid") {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-600/20">
        <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
        Valid
      </span>
    );
  }

  if (status === "review_required") {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-800 ring-1 ring-inset ring-amber-600/20">
        <AlertTriangle className="h-3 w-3" aria-hidden="true" />
        Review required
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2.5 py-0.5 text-xs font-medium text-rose-700 ring-1 ring-inset ring-rose-600/20">
      <XCircle className="h-3 w-3" aria-hidden="true" />
      Invalid
    </span>
  );
}

export function TypeBadge({ type }: { type: IdentifierType }) {
  if (type === "CIN") {
    return (
      <span className="inline-flex items-center rounded-md bg-blue-50 px-2 py-0.5 text-xs font-semibold text-blue-700 ring-1 ring-inset ring-blue-700/15">
        CIN
      </span>
    );
  }

  if (type === "LLPIN") {
    return (
      <span className="inline-flex items-center rounded-md bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-700 ring-1 ring-inset ring-slate-600/15">
        LLPIN
      </span>
    );
  }

  return (
    <span className="inline-flex items-center rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-500 ring-1 ring-inset ring-slate-500/15">
      Unknown
    </span>
  );
}
