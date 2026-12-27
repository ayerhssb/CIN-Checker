export const CIN_BASE_REGEX = /^[LU][0-9]{5}[A-Z]{2}[0-9]{4}[A-Z]{3}[0-9]{6}$/;
export const CIN_LENGTH = 21;

export interface CinSections {
  listingChar: string;
  industryCode: string;
  stateCode: string;
  yearStr: string;
  ownershipCode: string;
  registrationNumber: string;
}

/**
 * Slices a 21-character normalized CIN into its 6 structural sections.
 */
export function parseCinSections(normalizedCin: string): CinSections {
  return {
    listingChar: normalizedCin.slice(0, 1),
    industryCode: normalizedCin.slice(1, 6),
    stateCode: normalizedCin.slice(6, 8),
    yearStr: normalizedCin.slice(8, 12),
    ownershipCode: normalizedCin.slice(12, 15),
    registrationNumber: normalizedCin.slice(15, 21),
  };
}
