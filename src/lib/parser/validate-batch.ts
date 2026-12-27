import type {
  BatchSummary,
  BatchValidationResult,
  IdentifierResult,
} from "@/types/identifier";
import { normalizeIdentifierInput } from "@/lib/utils/normalize";
import { validateSingleIdentifier } from "./detect-identifier";

export const MAX_BATCH_ENTRIES = 500;
export const MAX_LINE_LENGTH = 100;
export const MAX_INPUT_BYTES = 50 * 1024; // 50 KB

export function calculateBatchSummary(results: IdentifierResult[]): BatchSummary {
  let valid = 0;
  let invalid = 0;
  let reviewRequired = 0;
  let cinCount = 0;
  let llpinCount = 0;
  let unknownCount = 0;

  for (const item of results) {
    if (item.status === "valid") valid += 1;
    else if (item.status === "invalid") invalid += 1;
    else if (item.status === "review_required") reviewRequired += 1;

    if (item.identifierType === "CIN") cinCount += 1;
    else if (item.identifierType === "LLPIN") llpinCount += 1;
    else unknownCount += 1;
  }

  return {
    total: results.length,
    valid,
    invalid,
    reviewRequired,
    cinCount,
    llpinCount,
    unknownCount,
  };
}

/**
 * Parses and validates a multiline batch of CIN / LLPIN identifiers.
 * Preserves original line numbers and duplicate entries; ignores blank lines.
 */
export function validateBatch(
  rawInput: string,
  options: { currentYear?: number } = {}
): BatchValidationResult {
  const byteLength = new TextEncoder().encode(rawInput).length;
  if (byteLength > MAX_INPUT_BYTES) {
    return {
      results: [],
      summary: calculateBatchSummary([]),
      limitError: `Input size (${(byteLength / 1024).toFixed(1)} KB) exceeds the maximum allowed limit of 50 KB.`,
    };
  }

  const lines = rawInput.split(/\r?\n/);
  const nonEmptyLines: Array<{ lineNumber: number; text: string }> = [];

  for (let i = 0; i < lines.length; i += 1) {
    const lineText = lines[i];
    if (lineText.trim().length > 0) {
      nonEmptyLines.push({ lineNumber: i + 1, text: lineText });
    }
  }

  if (nonEmptyLines.length > MAX_BATCH_ENTRIES) {
    return {
      results: [],
      summary: calculateBatchSummary([]),
      limitError: `Batch contains ${nonEmptyLines.length} identifiers, which exceeds the maximum limit of ${MAX_BATCH_ENTRIES} identifiers per batch.`,
    };
  }

  const results: IdentifierResult[] = nonEmptyLines.map(
    ({ lineNumber, text }, index) => {
      const id = `row-${lineNumber}-${index}`;
      if (text.length > MAX_LINE_LENGTH) {
        return {
          id,
          lineNumber,
          originalInput: text,
          normalizedValue: normalizeIdentifierInput(text),
          identifierType: "UNKNOWN",
          status: "invalid",
          errors: [
            `Line ${lineNumber} exceeds the maximum length of ${MAX_LINE_LENGTH} characters (received ${text.length}).`,
          ],
          warnings: [],
          parsed: {},
          verification: {
            level: "format_only",
            mcaVerified: false,
          },
        };
      }

      return validateSingleIdentifier(text, {
        id,
        lineNumber,
        currentYear: options.currentYear,
      });
    }
  );

  return {
    results,
    summary: calculateBatchSummary(results),
  };
}
