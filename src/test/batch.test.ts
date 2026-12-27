import { describe, it, expect } from "vitest";
import { MAX_BATCH_ENTRIES, validateBatch } from "@/lib/parser/validate-batch";

describe("validateBatch", () => {
  it("validates mixed CIN, LLPIN, compact LLPIN, unknown, blank lines, and preserves duplicates & line numbers", () => {
    const input = [
      "",
      "L17110MH1973PLC019786",
      "   ",
      "AAA-1234",
      "abc1234",
      "L17110MH1973PLC019786",
      "INVALID123",
    ].join("\n");

    const batch = validateBatch(input, { currentYear: 2026 });

    expect(batch.limitError).toBeUndefined();
    expect(batch.results).toHaveLength(5);
    expect(batch.results.map((r) => r.lineNumber)).toEqual([2, 4, 5, 6, 7]);

    expect(batch.summary).toEqual({
      total: 5,
      valid: 4,
      invalid: 1,
      reviewRequired: 0,
      cinCount: 2,
      llpinCount: 2,
      unknownCount: 1,
    });
  });

  it("handles empty and whitespace-only input cleanly", () => {
    const empty = validateBatch("");
    expect(empty.results).toHaveLength(0);
    expect(empty.summary.total).toBe(0);

    const spaces = validateBatch("   \n\t\n  ");
    expect(spaces.results).toHaveLength(0);
  });

  it("allows up to 500 entries and rejects 501 entries", () => {
    const exact500 = Array.from({ length: MAX_BATCH_ENTRIES }, () => "AAA-1234").join("\n");
    const res500 = validateBatch(exact500);
    expect(res500.limitError).toBeUndefined();
    expect(res500.results).toHaveLength(500);

    const over500 = Array.from({ length: MAX_BATCH_ENTRIES + 1 }, () => "AAA-1234").join("\n");
    const res501 = validateBatch(over500);
    expect(res501.limitError).toContain("500");
    expect(res501.results).toHaveLength(0);
  });

  it("rejects input exceeding 50 KB", () => {
    const huge = "A".repeat(51 * 1024);
    const res = validateBatch(huge);
    expect(res.limitError).toContain("50 KB");
  });

  it("flags lines exceeding 100 characters individually without breaking the batch", () => {
    const longLine = "A".repeat(101);
    const res = validateBatch(`${longLine}\nAAA-1234`);
    expect(res.results).toHaveLength(2);
    expect(res.results[0].status).toBe("invalid");
    expect(res.results[0].errors[0]).toContain("100 characters");
    expect(res.results[1].status).toBe("valid");
  });

  it("routes Unicode LLPIN lookalikes as LLPIN candidates instead of UNKNOWN", () => {
    const res = validateBatch("AAA-\u20131234");
    expect(res.results).toHaveLength(1);
    expect(res.results[0].identifierType).toBe("LLPIN");
    expect(res.results[0].status).toBe("invalid");
  });

  it("flags an unlisted OPC ownership code for review in a batch", () => {
    const res = validateBatch("U12345MH2018OPC000111");
    expect(res.results[0].identifierType).toBe("CIN");
    expect(res.results[0].status).toBe("review_required");
    expect(res.results[0].parsed.ownershipDescription).toBe(
      "Unrecognized ownership code"
    );
  });
});
