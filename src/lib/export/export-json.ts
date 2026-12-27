import type { BatchSummary, IdentifierResult } from "@/types/identifier";
import { calculateBatchSummary } from "@/lib/parser/validate-batch";

export interface JsonExportPayload {
  tool: "FileSure CIN / LLPIN Checker";
  exportedAt: string;
  disclaimer: string;
  summary: BatchSummary;
  results: IdentifierResult[];
}

/**
 * Converts validation results into a structured JSON string preserving
 * error arrays, warning arrays, and verification metadata.
 */
export function generateJsonExport(results: IdentifierResult[]): string {
  const payload: JsonExportPayload = {
    tool: "FileSure CIN / LLPIN Checker",
    exportedAt: new Date().toISOString(),
    disclaimer:
      "Format and structural validation only. This export does not confirm live MCA registration or company existence.",
    summary: calculateBatchSummary(results),
    results,
  };

  return JSON.stringify(payload, null, 2);
}
