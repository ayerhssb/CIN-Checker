import type { IdentifierResult, ValidationStatus } from "@/types/identifier";
import {
  hasNonAsciiCharacters,
  normalizeIdentifierInput,
} from "@/lib/utils/normalize";
import { CIN_LENGTH, parseCinSections } from "./parse-cin";
import { lookupStateCode } from "./state-codes";
import { lookupOwnershipCode } from "./ownership-codes";

export interface ValidateCinOptions {
  id?: string;
  lineNumber?: number;
  currentYear?: number;
}

/**
 * Validates a single Corporate Identification Number (CIN) structurally and semantically.
 * Performs format and reference-data checks only; does not verify live MCA registration.
 */
export function validateCin(
  originalInput: string,
  options: ValidateCinOptions = {}
): IdentifierResult {
  const {
    id = `cin-${options.lineNumber ?? 1}`,
    lineNumber = 1,
    currentYear = new Date().getFullYear(),
  } = options;

  const normalized = normalizeIdentifierInput(originalInput);
  const errors: string[] = [];
  const warnings: string[] = [];
  const parsed: IdentifierResult["parsed"] = {};
  let needsReview = false;

  if (normalized.length === 0) {
    errors.push("CIN input cannot be empty.");
    return {
      id,
      lineNumber,
      originalInput,
      normalizedValue: normalized,
      identifierType: "CIN",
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

  if (hasNonAsciiCharacters(normalized)) {
    errors.push(
      "CIN contains non-ASCII or Unicode lookalike characters; only standard ASCII letters and digits are allowed."
    );
  }

  if (/[^A-Z0-9]/.test(normalized)) {
    errors.push(
      "CIN must contain only uppercase ASCII letters (A–Z) and digits (0–9) with no spaces or special characters."
    );
  }

  if (normalized.length !== CIN_LENGTH) {
    errors.push(
      `CIN must contain exactly ${CIN_LENGTH} characters (received ${normalized.length}).`
    );
  } else {
    const sections = parseCinSections(normalized);

    // 1. Listing status (position 1)
    if (sections.listingChar === "L") {
      parsed.listingStatus = "Listed";
    } else if (sections.listingChar === "U") {
      parsed.listingStatus = "Unlisted";
    } else {
      errors.push(
        `Listing status at position 1 must be "L" (Listed) or "U" (Unlisted); found "${sections.listingChar}".`
      );
    }

    // 2. Industry code (positions 2–6)
    if (/^[0-9]{5}$/.test(sections.industryCode)) {
      parsed.industryCode = sections.industryCode;
    } else {
      errors.push(
        `Industry code at positions 2–6 must be 5 numeric digits; found "${sections.industryCode}".`
      );
    }

    // 3. State code (positions 7–8)
    if (/^[A-Z]{2}$/.test(sections.stateCode)) {
      parsed.stateCode = sections.stateCode;
      const stateMeta = lookupStateCode(sections.stateCode);

      if (!stateMeta) {
        parsed.stateStatus = "unknown";
        warnings.push(
          `State code "${sections.stateCode}" is not present in the supported state-code reference; manual review is required.`
        );
        needsReview = true;
      } else if (stateMeta.status === "current") {
        parsed.stateName = stateMeta.name;
        parsed.stateCategory = stateMeta.category;
        parsed.stateStatus = "current";
      } else if (stateMeta.status === "historical") {
        parsed.stateName = stateMeta.name;
        parsed.stateCategory = stateMeta.category;
        parsed.stateStatus = "historical";
        warnings.push(
          `State code "${sections.stateCode}" (${stateMeta.name}) is a historical code and is not valid for every incorporation year; manual review is required.`
        );
        needsReview = true;
      } else {
        parsed.stateName = stateMeta.name;
        parsed.stateCategory = stateMeta.category;
        parsed.stateStatus = "alternate";
        warnings.push(
          `State code "${sections.stateCode}" (${stateMeta.name}) is an alternate code whose CIN-specific use is not established by available authoritative references; manual review is required.`
        );
        needsReview = true;
      }
    } else {
      errors.push(
        `State code at positions 7–8 must be 2 uppercase letters; found "${sections.stateCode}".`
      );
    }

    // 4. Incorporation year (positions 9–12)
    if (/^[0-9]{4}$/.test(sections.yearStr)) {
      const year = Number.parseInt(sections.yearStr, 10);
      parsed.incorporationYear = year;

      if (sections.yearStr === "0000" || year === 0) {
        errors.push("Incorporation year cannot be 0000.");
      } else if (year > currentYear) {
        errors.push(
          `Incorporation year ${year} cannot be later than the current calendar year (${currentYear}).`
        );
      }
    } else {
      errors.push(
        `Incorporation year at positions 9–12 must be 4 numeric digits; found "${sections.yearStr}".`
      );
    }

    // 5. Ownership / company category code (positions 13–15)
    if (/^[A-Z]{3}$/.test(sections.ownershipCode)) {
      parsed.ownershipCode = sections.ownershipCode;
      const ownershipMeta = lookupOwnershipCode(sections.ownershipCode);

      if (ownershipMeta) {
        parsed.ownershipDescription = ownershipMeta.description;
        parsed.broadCompanyType = ownershipMeta.broadCompanyType;
        parsed.governmentOwnership = ownershipMeta.governmentOwnership;

        if (sections.ownershipCode === "FLC") {
          warnings.push(
            'Ownership code "FLC" is mapped to "Public limited foreign company incorporated in India" per primary statistical references; note that one government manual describes FLC as a financial lease company.'
          );
        }
      } else {
        parsed.ownershipDescription = "Unrecognized ownership code";
        warnings.push(
          `Ownership code "${sections.ownershipCode}" is unrecognized in the supported CIN ownership-code reference; manual review is required.`
        );
        needsReview = true;
      }
    } else {
      errors.push(
        `Ownership code at positions 13–15 must be 3 uppercase letters; found "${sections.ownershipCode}".`
      );
    }

    // 6. Registration sequence (positions 16–21)
    if (/^[0-9]{6}$/.test(sections.registrationNumber)) {
      parsed.registrationNumber = sections.registrationNumber;
    } else {
      errors.push(
        `Registration sequence at positions 16–21 must be 6 numeric digits; found "${sections.registrationNumber}".`
      );
    }
  }

  let status: ValidationStatus;
  if (errors.length > 0) {
    status = "invalid";
  } else if (needsReview) {
    status = "review_required";
  } else {
    status = "valid";
  }

  return {
    id,
    lineNumber,
    originalInput,
    normalizedValue: normalized,
    identifierType: "CIN",
    status,
    errors,
    warnings,
    parsed,
    verification: {
      level: "format_only",
      mcaVerified: false,
    },
  };
}
