import type { OwnershipCodeMetadata } from "./cin-types";

const OWNERSHIP_SOURCE =
  "MoSPI / Indian government statistical & MCA CIN company-category classification";

export const OWNERSHIP_CODES: Record<string, OwnershipCodeMetadata> = {
  GOI: {
    code: "GOI",
    description: "Union Government company",
    broadCompanyType: "Government company",
    governmentOwnership: "Union Government",
    source: OWNERSHIP_SOURCE,
  },
  SGC: {
    code: "SGC",
    description: "State Government company",
    broadCompanyType: "Government company",
    governmentOwnership: "State Government",
    source: OWNERSHIP_SOURCE,
  },
  PLC: {
    code: "PLC",
    description: "Public limited Indian non-government company",
    broadCompanyType: "Public limited company",
    governmentOwnership: "Indian non-government",
    source: OWNERSHIP_SOURCE,
  },
  PTC: {
    code: "PTC",
    description: "Private limited Indian non-government company",
    broadCompanyType: "Private limited company",
    governmentOwnership: "Indian non-government",
    source: OWNERSHIP_SOURCE,
  },
  OPC: {
    code: "OPC",
    description: "One Person Company",
    broadCompanyType: "One Person Company",
    governmentOwnership: "Indian non-government",
    source: OWNERSHIP_SOURCE,
  },
  FLC: {
    code: "FLC",
    description: "Public limited foreign company incorporated in India",
    broadCompanyType: "Public limited foreign company",
    governmentOwnership:
      "Foreign company incorporated in India; government ownership is not encoded by this classification",
    notes:
      "Research caveat: One government manual describes FLC as a financial lease company, whereas MoSPI and other government statistical references describe it as a public limited foreign company incorporated in India.",
    source: OWNERSHIP_SOURCE,
  },
  FTC: {
    code: "FTC",
    description: "Private limited foreign company incorporated in India",
    broadCompanyType: "Private limited foreign company",
    governmentOwnership:
      "Foreign company incorporated in India; government ownership is not encoded by this classification",
    source: OWNERSHIP_SOURCE,
  },
  ULL: {
    code: "ULL",
    description: "Unlimited liabilities public",
    broadCompanyType: "Unlimited liability public company",
    governmentOwnership: "Government ownership not encoded",
    source: OWNERSHIP_SOURCE,
  },
  ULT: {
    code: "ULT",
    description: "Unlimited liabilities private",
    broadCompanyType: "Unlimited liability private company",
    governmentOwnership: "Government ownership not encoded",
    source: OWNERSHIP_SOURCE,
  },
  GAP: {
    code: "GAP",
    description: "Guarantee and Association public",
    broadCompanyType: "Guarantee and association public company",
    governmentOwnership: "Government ownership not encoded",
    source: OWNERSHIP_SOURCE,
  },
  GAT: {
    code: "GAT",
    description: "Guarantee and Association private",
    broadCompanyType: "Guarantee and association private company",
    governmentOwnership: "Government ownership not encoded",
    source: OWNERSHIP_SOURCE,
  },
  NPL: {
    code: "NPL",
    description: "Section 25 company",
    broadCompanyType: "Section 25 / not-for-profit company",
    governmentOwnership: "Government ownership not encoded",
    source: OWNERSHIP_SOURCE,
  },
};

export function lookupOwnershipCode(
  code: string
): OwnershipCodeMetadata | undefined {
  return OWNERSHIP_CODES[code.toUpperCase()];
}
