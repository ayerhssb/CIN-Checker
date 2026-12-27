import { describe, it, expect } from "vitest";
import { validateLlpin } from "@/lib/llpin/validate-llpin";

describe("validateLlpin", () => {
  it("validates canonical AAA-1234 format without inventing CIN semantics", () => {
    const result = validateLlpin("AAA-1234");

    expect(result.identifierType).toBe("LLPIN");
    expect(result.status).toBe("valid");
    expect(result.errors).toEqual([]);
    expect(result.warnings).toEqual([]);
    expect(result.normalizedValue).toBe("AAA-1234");
    expect(result.parsed.llpPrefix).toBe("AAA");
    expect(result.parsed.llpSequence).toBe("1234");
    expect(result.parsed.incorporationYear).toBeUndefined();
    expect(result.parsed.stateCode).toBeUndefined();
    expect(result.parsed.listingStatus).toBeUndefined();
    expect(result.parsed.ownershipCode).toBeUndefined();
    expect(result.verification).toEqual({
      level: "format_only",
      mcaVerified: false,
    });
  });

  it("normalizes lowercase and whitespace", () => {
    const result = validateLlpin("  aab-9876 ");
    expect(result.status).toBe("valid");
    expect(result.originalInput).toBe("  aab-9876 ");
    expect(result.normalizedValue).toBe("AAB-9876");
  });

  it("normalizes compact AAA1234 to AAA-1234 with a warning and preserves originalInput", () => {
    const result = validateLlpin("abc1234");
    expect(result.status).toBe("valid");
    expect(result.originalInput).toBe("abc1234");
    expect(result.normalizedValue).toBe("ABC-1234");
    expect(result.warnings.length).toBe(1);
    expect(result.warnings[0]).toContain("ABC-1234");
  });

  it("rejects incorrect separators, wrong letter/digit counts, special chars, empty, and Unicode", () => {
    expect(validateLlpin("AAA_1234").status).toBe("invalid");
    expect(validateLlpin("AA-1234").status).toBe("invalid");
    expect(validateLlpin("AAAA-1234").status).toBe("invalid");
    expect(validateLlpin("AAA-123").status).toBe("invalid");
    expect(validateLlpin("AAA-12345").status).toBe("invalid");
    expect(validateLlpin("AAA-12@4").status).toBe("invalid");
    expect(validateLlpin("").status).toBe("invalid");

    // En-dash U+2013 instead of ASCII hyphen
    const unicodeRes = validateLlpin("AAA\u20131234");
    expect(unicodeRes.status).toBe("invalid");
    expect(unicodeRes.errors.some((e) => e.includes("Unicode"))).toBe(true);
  });

  it("checks prefix and sequence character positions independently", () => {
    expect(validateLlpin("AA1-1234").status).toBe("invalid");
    expect(validateLlpin("AAA-12A4").status).toBe("invalid");
    expect(validateLlpin("AAA 1234").status).toBe("invalid");
    expect(validateLlpin("AAA-1234-").status).toBe("invalid");
    expect(validateLlpin("AAA--1234").status).toBe("invalid");
  });

  it("preserves Unicode lookalikes and does not case-fold them to ASCII", () => {
    const result = validateLlpin("AAA-\u00df123");
    expect(result.status).toBe("invalid");
    expect(result.normalizedValue).toBe("AAA-\u00df123");
    expect(result.errors.some((error) => error.includes("Unicode"))).toBe(true);
  });

  it("keeps compact LLPIN normalization isolated from canonical format", () => {
    expect(validateLlpin("A1A1234").status).toBe("invalid");
    expect(validateLlpin("0001234").status).toBe("invalid");
    expect(validateLlpin("AAA0000").status).toBe("valid");
  });
});
