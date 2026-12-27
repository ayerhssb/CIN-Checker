import type { IdentifierResult } from "@/types/identifier";

const FORMULA_INJECTION_PREFIXES = /^[=+\-@\t\r]/;

/**
 * Neutralizes spreadsheet formula injection by prefixing dangerous leading characters
 * with a single quote, and applies RFC 4180 CSV escaping.
 */
export function sanitizeAndEscapeCsvCell(value: unknown): string {
  const raw = value === undefined || value === null ? "" : String(value);
  const safe = FORMULA_INJECTION_PREFIXES.test(raw) ? `'${raw}` : raw;

  if (/[",\r\n]/.test(safe)) {
    return `"${safe.replace(/"/g, '""')}"`;
  }
  return safe;
}

const CSV_HEADERS = [
  "Line Number",
  "Original Input",
  "Normalized Value",
  "Identifier Type",
  "Status",
  "Listing Status",
  "Industry Code",
  "State Code",
  "State Name",
  "Incorporation Year",
  "Ownership Code",
  "Ownership Description",
  "Government Ownership",
  "Registration Number",
  "LLP Prefix",
  "LLP Sequence",
  "Errors",
  "Warnings",
  "Verification Level",
  "MCA Verified",
];

/**
 * Converts validation results into a formula-injection-safe CSV string.
 */
export function generateCsvExport(results: IdentifierResult[]): string {
  const headerLine = CSV_HEADERS.map(sanitizeAndEscapeCsvCell).join(",");

  const rows = results.map((item) => {
    const cells = [
      item.lineNumber,
      item.originalInput,
      item.normalizedValue,
      item.identifierType,
      item.status,
      item.parsed.listingStatus ?? "",
      item.parsed.industryCode ?? "",
      item.parsed.stateCode ?? "",
      item.parsed.stateName ?? "",
      item.parsed.incorporationYear ?? "",
      item.parsed.ownershipCode ?? "",
      item.parsed.ownershipDescription ?? "",
      item.parsed.governmentOwnership ?? "",
      item.parsed.registrationNumber ?? "",
      item.parsed.llpPrefix ?? "",
      item.parsed.llpSequence ?? "",
      item.errors.join(" | "),
      item.warnings.join(" | "),
      item.verification.level,
      item.verification.mcaVerified ? "true" : "false",
    ];
    return cells.map(sanitizeAndEscapeCsvCell).join(",");
  });

  return [headerLine, ...rows].join("\r\n");
}
