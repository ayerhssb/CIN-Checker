import type { IdentifierResult } from "@/types/identifier";
import {
  hasNonAsciiCharacters,
  normalizeIdentifierInput,
} from "@/lib/utils/normalize";

export const LLPIN_CANONICAL_REGEX = /^[A-Z]{3}-[0-9]{4}$/;
export const LLPIN_COMPACT_REGEX = /^[A-Z]{3}[0-9]{4}$/;

export interface ValidateLlpinOptions {
  id?: string;
  lineNumber?: number;
}

/**
 * Validates a Limited Liability Partnership Identification Number (LLPIN)
 * against the conventional AAA-1234 format (with optional AAA1234 normalization).
 * Does not extract CIN-specific semantics or verify MCA existence.
 */
export function validateLlpin(
  originalInput: string,
  options: ValidateLlpinOptions = {}
): IdentifierResult {
  const { id = `llpin-${options.lineNumber ?? 1}`, lineNumber = 1 } = options;

  const trimmedUpper = normalizeIdentifierInput(originalInput);
  const errors: string[] = [];
  const warnings: string[] = [];
  const parsed: IdentifierResult["parsed"] = {};
  let normalizedValue = trimmedUpper;

  if (trimmedUpper.length === 0) {
    errors.push("LLPIN input cannot be empty.");
    return {
      id,
      lineNumber,
      originalInput,
      normalizedValue,
      identifierType: "LLPIN",
      status: "invalid",
      errors,
      warnings,
      parsed,
      verification: {
        level: "format_only",
        mcaVerified: false,
      },
    };
  }

  if (hasNonAsciiCharacters(trimmedUpper)) {
    errors.push(
      "LLPIN contains non-ASCII or Unicode lookalike characters; only standard ASCII letters, a hyphen, and digits are allowed."
    );
  }

  if (LLPIN_CANONICAL_REGEX.test(trimmedUpper)) {
    parsed.llpPrefix = trimmedUpper.slice(0, 3);
    parsed.llpSequence = trimmedUpper.slice(4, 8);
  } else if (LLPIN_COMPACT_REGEX.test(trimmedUpper)) {
    const prefix = trimmedUpper.slice(0, 3);
    const sequence = trimmedUpper.slice(3, 7);
    normalizedValue = `${prefix}-${sequence}`;
    parsed.llpPrefix = prefix;
    parsed.llpSequence = sequence;
    warnings.push(
      `Compact LLPIN "${trimmedUpper}" was automatically normalized to "${normalizedValue}" by inserting a hyphen.`
    );
  } else {
    // Provide specific, actionable error messages for common LLPIN mistakes
    if (/[^A-Z0-9-]/.test(trimmedUpper)) {
      if (/^[A-Z]{3}[^A-Z0-9-][0-9]{4}$/.test(trimmedUpper)) {
        errors.push(
          'LLPIN separator must be a hyphen ("-") in the format AAA-1234.'
        );
      } else {
        errors.push(
          'LLPIN contains invalid characters; expected 3 uppercase letters, a hyphen ("-"), and 4 digits (e.g., AAA-1234).'
        );
      }
    } else if (trimmedUpper.includes("-")) {
      const parts = trimmedUpper.split("-");
      if (parts.length !== 2) {
        errors.push(
          'LLPIN must contain exactly one hyphen separating 3 letters and 4 digits (e.g., AAA-1234).'
        );
      } else {
        const [prefix, seq] = parts;
        if (!/^[A-Z]{3}$/.test(prefix)) {
          errors.push(
            `LLPIN prefix before the hyphen must be exactly 3 uppercase letters; found "${prefix}".`
          );
        }
        if (!/^[0-9]{4}$/.test(seq)) {
          errors.push(
            `LLPIN sequence after the hyphen must be exactly 4 digits; found "${seq}".`
          );
        }
      }
    } else {
      // No hyphen and didn't match AAA1234
      const match = /^([A-Z]*)([0-9]*)$/.exec(trimmedUpper);
      if (match) {
        const [, letters, digits] = match;
        if (letters.length !== 3) {
          errors.push(
            `LLPIN must begin with exactly 3 uppercase letters; found ${letters.length}.`
          );
        }
        if (digits.length !== 4) {
          errors.push(
            `LLPIN must end with exactly 4 digits; found ${digits.length}.`
          );
        }
      } else {
        errors.push(
          "LLPIN must follow the conventional format AAA-1234 (3 uppercase letters, a hyphen, and 4 digits)."
        );
      }
    }
  }

  return {
    id,
    lineNumber,
    originalInput,
    normalizedValue,
    identifierType: "LLPIN",
    status: errors.length > 0 ? "invalid" : "valid",
    errors,
    warnings,
    parsed,
    verification: {
      level: "format_only",
      mcaVerified: false,
    },
  };
}
