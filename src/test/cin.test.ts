import { describe, it, expect } from "vitest";
import { validateCin } from "@/lib/cin/validate-cin";

describe("validateCin", () => {
  const CURRENT_YEAR = 2026;

  it("validates the canonical 21-character CIN example", () => {
    const result = validateCin("L17110MH1973PLC019786", {
      currentYear: CURRENT_YEAR,
    });

    expect(result.identifierType).toBe("CIN");
    expect(result.status).toBe("valid");
    expect(result.errors).toEqual([]);
    expect(result.warnings).toEqual([]);
    expect(result.normalizedValue).toBe("L17110MH1973PLC019786");
    expect(result.parsed.listingStatus).toBe("Listed");
    expect(result.parsed.industryCode).toBe("17110");
    expect(result.parsed.stateCode).toBe("MH");
    expect(result.parsed.stateName).toBe("Maharashtra");
    expect(result.parsed.incorporationYear).toBe(1973);
    expect(result.parsed.ownershipCode).toBe("PLC");
    expect(result.parsed.ownershipDescription).toBe(
      "Public limited Indian non-government company"
    );
    expect(result.parsed.governmentOwnership).toBe("Indian non-government");
    expect(result.parsed.registrationNumber).toBe("019786");
    expect(result.verification).toEqual({
      level: "format_only",
      mcaVerified: false,
    });
  });

  it("handles lowercase input and leading/trailing whitespace while preserving originalInput", () => {
    const raw = "  u12345dl2010ptc123456  ";
    const result = validateCin(raw, { currentYear: CURRENT_YEAR });

    expect(result.status).toBe("valid");
    expect(result.originalInput).toBe(raw);
    expect(result.normalizedValue).toBe("U12345DL2010PTC123456");
    expect(result.parsed.listingStatus).toBe("Unlisted");
    expect(result.parsed.stateName).toBe("Delhi");
  });

  it("does not confuse unlisted status (U) with private ownership when PLC is used", () => {
    const result = validateCin("U12345KA2015PLC098765", {
      currentYear: CURRENT_YEAR,
    });

    expect(result.status).toBe("valid");
    expect(result.parsed.listingStatus).toBe("Unlisted");
    expect(result.parsed.ownershipCode).toBe("PLC");
    expect(result.parsed.ownershipDescription).toBe(
      "Public limited Indian non-government company"
    );
  });

  it("rejects incorrect lengths (too short and too long)", () => {
    const shortRes = validateCin("L17110MH1973PLC01978", {
      currentYear: CURRENT_YEAR,
    });
    expect(shortRes.status).toBe("invalid");
    expect(shortRes.errors[0]).toContain("21 characters");

    const longRes = validateCin("L17110MH1973PLC0197860", {
      currentYear: CURRENT_YEAR,
    });
    expect(longRes.status).toBe("invalid");
    expect(longRes.errors[0]).toContain("21 characters");
  });

  it("rejects invalid first character", () => {
    const result = validateCin("X17110MH1973PLC019786", {
      currentYear: CURRENT_YEAR,
    });
    expect(result.status).toBe("invalid");
    expect(result.errors.some((e) => e.includes('position 1'))).toBe(true);
  });

  it("rejects invalid industry-code characters", () => {
    const result = validateCin("L17A10MH1973PLC019786", {
      currentYear: CURRENT_YEAR,
    });
    expect(result.status).toBe("invalid");
    expect(result.errors.some((e) => e.includes("Industry code"))).toBe(true);
  });

  it("rejects invalid state-code characters", () => {
    const result = validateCin("L17110M11973PLC019786", {
      currentYear: CURRENT_YEAR,
    });
    expect(result.status).toBe("invalid");
    expect(result.errors.some((e) => e.includes("State code"))).toBe(true);
  });

  it("flags unknown 2-letter state code as review_required with warning", () => {
    const result = validateCin("L17110XY1973PLC019786", {
      currentYear: CURRENT_YEAR,
    });
    expect(result.status).toBe("review_required");
    expect(result.errors).toEqual([]);
    expect(result.parsed.stateCode).toBe("XY");
    expect(result.warnings.some((w) => w.includes("XY"))).toBe(true);
  });

  it("flags historical and alternate state codes as review_required while preserving code and state name", () => {
    const orRes = validateCin("U12345OR1995PTC001234", {
      currentYear: CURRENT_YEAR,
    });
    expect(orRes.status).toBe("review_required");
    expect(orRes.parsed.stateCode).toBe("OR");
    expect(orRes.parsed.stateName).toContain("Odisha");
    expect(orRes.warnings.some((w) => w.includes("historical"))).toBe(true);

    const tgRes = validateCin("U12345TG2018PTC001234", {
      currentYear: CURRENT_YEAR,
    });
    expect(tgRes.status).toBe("review_required");
    expect(tgRes.parsed.stateCode).toBe("TG");
    expect(tgRes.parsed.stateName).toContain("Telangana");
    expect(tgRes.warnings.some((w) => w.includes("alternate"))).toBe(true);
  });

  it("rejects incorporation year 0000 and future years, but allows pre-1956 years", () => {
    const zeroRes = validateCin("L17110MH0000PLC019786", {
      currentYear: CURRENT_YEAR,
    });
    expect(zeroRes.status).toBe("invalid");
    expect(zeroRes.errors.some((e) => e.includes("0000"))).toBe(true);

    const futureRes = validateCin("L17110MH2027PLC019786", {
      currentYear: CURRENT_YEAR,
    });
    expect(futureRes.status).toBe("invalid");
    expect(futureRes.errors.some((e) => e.includes("2027"))).toBe(true);

    const pre1956Res = validateCin("L17110MH1940PLC019786", {
      currentYear: CURRENT_YEAR,
    });
    expect(pre1956Res.status).toBe("valid");
    expect(pre1956Res.parsed.incorporationYear).toBe(1940);
  });

  it("handles known ownership codes and leaves OPC unrecognized", () => {
    const goiRes = validateCin("U12345DL2001GOI000111", {
      currentYear: CURRENT_YEAR,
    });
    expect(goiRes.status).toBe("valid");
    expect(goiRes.parsed.governmentOwnership).toBe("Union Government");

    const flcRes = validateCin("U12345MH2005FLC000111", {
      currentYear: CURRENT_YEAR,
    });
    expect(flcRes.status).toBe("valid");
    expect(flcRes.warnings.some((w) => w.includes("FLC"))).toBe(true);

    const opcRes = validateCin("U12345MH2018OPC000111", {
      currentYear: CURRENT_YEAR,
    });
    expect(opcRes.status).toBe("review_required");
    expect(opcRes.parsed.ownershipCode).toBe("OPC");
    expect(opcRes.parsed.ownershipDescription).toBe(
      "Unrecognized ownership code"
    );
  });

  it("rejects invalid registration-number characters", () => {
    const result = validateCin("L17110MH1973PLC01978A", {
      currentYear: CURRENT_YEAR,
    });
    expect(result.status).toBe("invalid");
    expect(result.errors.some((e) => e.includes("Registration sequence"))).toBe(
      true
    );
  });

  it("rejects empty strings, special characters, and Unicode lookalike characters", () => {
    expect(validateCin("").status).toBe("invalid");

    const specialRes = validateCin("L17110MH1973PLC-19786", {
      currentYear: CURRENT_YEAR,
    });
    expect(specialRes.status).toBe("invalid");
    expect(specialRes.errors.length).toBeGreaterThan(0);

    // Cyrillic 'М' (U+041C) instead of Latin 'M'
    const unicodeRes = validateCin("L17110\u041CH1973PLC019786", {
      currentYear: CURRENT_YEAR,
    });
    expect(unicodeRes.status).toBe("invalid");
    expect(unicodeRes.errors.some((e) => e.includes("Unicode"))).toBe(true);
  });

  it("reports multiple invalid sections in a single CIN", () => {
    const result = validateCin("X17A10M10000P1C01978Z", {
      currentYear: CURRENT_YEAR,
    });
    expect(result.status).toBe("invalid");
    expect(result.errors.length).toBeGreaterThanOrEqual(5);
  });

  it("checks every CIN character position independently", () => {
    const valid = "L17110MH1973PLC019786";

    for (let index = 0; index < valid.length; index += 1) {
      const replacement = index === 0
        ? "X"
        : index >= 1 && index <= 5
          ? "A"
          : index >= 6 && index <= 7
            ? "1"
            : index >= 8 && index <= 11
              ? "A"
              : index >= 12 && index <= 14
                ? "1"
                : "A";

      const mutated = `${valid.slice(0, index)}${replacement}${valid.slice(index + 1)}`;
      expect(validateCin(mutated, { currentYear: CURRENT_YEAR }).status).toBe(
        "invalid"
      );
    }
  });

  it("does not normalize Unicode case-folded lookalikes into ASCII", () => {
    const sharpS = validateCin("L17110MH1973PLC019786");
    expect(sharpS.status).toBe("valid");

    const mutated = `L17110MH1973PLC01978\u00df`;
    const result = validateCin(mutated, { currentYear: CURRENT_YEAR });
    expect(result.status).toBe("invalid");
    expect(result.normalizedValue).toBe(mutated);
    expect(result.errors.some((error) => error.includes("Unicode"))).toBe(true);
  });

  it("accepts year boundaries and rejects alphabetic year digits", () => {
    expect(
      validateCin("L17110MH1857PLC019786", { currentYear: CURRENT_YEAR }).status
    ).toBe("valid");

    const alphabeticYear = validateCin("L17110MH20A6PLC019786", {
      currentYear: CURRENT_YEAR,
    });
    expect(alphabeticYear.status).toBe("invalid");
    expect(
      alphabeticYear.errors.some((error) => error.includes("Incorporation year"))
    ).toBe(true);
  });
});
