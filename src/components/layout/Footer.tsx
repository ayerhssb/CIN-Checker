import { Info } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-slate-900">
              FileSure CIN / LLPIN Checker
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Validate company identifiers with clarity. Built for compliance and
              operations workflows.
            </p>
          </div>

          <div className="flex max-w-xl items-start gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-600">
            <Info
              className="mt-0.5 h-4 w-4 shrink-0 text-slate-500"
              aria-hidden="true"
            />
            <p>
              <strong>MCA Verification Disclaimer:</strong> All checks run
              locally in your browser against structural rules and reference
              code tables. Passing validation does not confirm that an entity
              is active, registered, or verified in the Ministry of Corporate
              Affairs (MCA) database.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
