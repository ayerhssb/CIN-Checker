export type IdentifierType = "CIN" | "LLPIN" | "UNKNOWN";

export type ValidationStatus = "valid" | "invalid" | "review_required";

export interface IdentifierResult {
  id: string;
  lineNumber: number;

  originalInput: string;
  normalizedValue: string;

  identifierType: IdentifierType;
  status: ValidationStatus;

  errors: string[];
  warnings: string[];

  parsed: {
    listingStatus?: "Listed" | "Unlisted";

    industryCode?: string;

    stateCode?: string;
    stateName?: string;
    stateCategory?: "State" | "Union Territory";
    stateStatus?: "current" | "historical" | "alternate" | "unknown";

    incorporationYear?: number;

    ownershipCode?: string;
    ownershipDescription?: string;

    broadCompanyType?: string;
    governmentOwnership?: string;

    registrationNumber?: string;

    llpPrefix?: string;
    llpSequence?: string;
  };

  verification: {
    level: "format_only";
    mcaVerified: false;
  };
}

export interface BatchSummary {
  total: number;
  valid: number;
  invalid: number;
  reviewRequired: number;
  cinCount: number;
  llpinCount: number;
  unknownCount: number;
}

export interface BatchValidationResult {
  results: IdentifierResult[];
  summary: BatchSummary;
  limitError?: string;
}
