import type { IdentifierResult, IdentifierType } from "@/types/identifier";
import { normalizeIdentifierInput } from "@/lib/utils/normalize";
import { validateCin, type ValidateCinOptions } from "@/lib/cin/validate-cin";
import { validateLlpin } from "@/lib/llpin/validate-llpin";

/**
 * Classifies a normalized identifier into CIN, LLPIN, or UNKNOWN
 * based on structural resemblance so the appropriate validator can
 * produce detailed section-level errors.
 */
export function detectIdentifierType(normalized: string): IdentifierType {
  if (normalized.length === 0) {
    return "UNKNOWN";
  }

  // Exact or near-exact LLPIN patterns (canonical AAA-1234, compact AAA1234, or short hyphen/separator variants)
  if (/^[A-Z]{3}-[0-9]{4}$/.test(normalized) || /^[A-Z]{3}[0-9]{4}$/.test(normalized)) {
    return "LLPIN";
  }

  if (
    normalized.length <= 12 &&
    (/^[A-Z\u0080-\uFFFF]{2,4}[-–—_/\s][0-9]{3,5}$/.test(normalized) ||
      /^[A-Z]{2,4}[-–—_/\s]?[0-9]{3,5}$/.test(normalized) ||
      (/^[A-Z0-9\u0080-\uFFFF-]+$/.test(normalized) && normalized.includes("-")))
  ) {
    return "LLPIN";
  }

  // Exact 21-char candidate or near-21-char CIN candidate starting with L/U + digits
  if (normalized.length === 21) {
    return "CIN";
  }

  if (
    normalized.length >= 18 &&
    normalized.length <= 24 &&
    /^[LU][0-9]{3,}/.test(normalized)
  ) {
    return "CIN";
  }

  return "UNKNOWN";
}

/**
 * Validates a single identifier by detecting its type and routing to
 * the appropriate validator.
 */
export function validateSingleIdentifier(
  originalInput: string,
  options: ValidateCinOptions = {}
): IdentifierResult {
  const { id = `id-${options.lineNumber ?? 1}`, lineNumber = 1 } = options;
  const normalized = normalizeIdentifierInput(originalInput);
  const detectedType = detectIdentifierType(normalized);

  if (detectedType === "CIN") {
    return validateCin(originalInput, { ...options, id, lineNumber });
  }

  if (detectedType === "LLPIN") {
    return validateLlpin(originalInput, { id, lineNumber });
  }

  return {
    id,
    lineNumber,
    originalInput,
    normalizedValue: normalized,
    identifierType: "UNKNOWN",
    status: "invalid",
    errors: [
      'Unrecognized identifier format. Expected a 21-character CIN (e.g., L17110MH1973PLC019786) or an LLPIN in AAA-1234 format (e.g., AAA-1234).',
    ],
    warnings: [],
    parsed: {},
    verification: {
      level: "format_only",
      mcaVerified: false,
    },
  };
}
