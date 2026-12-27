import { describe, it, expect } from "vitest";
import { generateCsvExport, sanitizeAndEscapeCsvCell } from "@/lib/export/export-csv";
import { generateJsonExport } from "@/lib/export/export-json";
import { validateBatch } from "@/lib/parser/validate-batch";

describe("export utilities", () => {
  it("protects against spreadsheet formula injection and escapes commas, quotes, and newlines", () => {
    expect(sanitizeAndEscapeCsvCell("=CMD()")).toBe("'=CMD()");
    expect(sanitizeAndEscapeCsvCell("+1+1")).toBe("'+1+1");
    expect(sanitizeAndEscapeCsvCell("-100")).toBe("'-100");
    expect(sanitizeAndEscapeCsvCell("@SUM(A1)")).toBe("'@SUM(A1)");
    expect(sanitizeAndEscapeCsvCell('hello, "world"')).toBe('"hello, ""world"""');
    expect(sanitizeAndEscapeCsvCell("line1\nline2")).toBe('"line1\nline2"');
  });

  it("generates valid CSV for mixed results and empty results", () => {
    const emptyCsv = generateCsvExport([]);
    expect(emptyCsv.split("\r\n")).toHaveLength(1);

    const batch = validateBatch("L17110MH1973PLC019786\n=HYPERLINK(\"http://bad\")\nAAA1234", {
      currentYear: 2026,
    });
    const csv = generateCsvExport(batch.results);
    const lines = csv.split("\r\n");
    expect(lines).toHaveLength(4);
    expect(csv).toContain("L17110MH1973PLC019786");
    expect(csv).toContain("'=HYPERLINK");
    expect(csv).toContain("AAA-1234");
  });

  it("generates structured JSON preserving errors, warnings, and verification metadata", () => {
    const batch = validateBatch("L17110MH1973PLC019786\nABC1234\nBAD", {
      currentYear: 2026,
    });
    const jsonStr = generateJsonExport(batch.results);
    const parsed = JSON.parse(jsonStr);

    expect(parsed.tool).toBe("FileSure CIN / LLPIN Checker");
    expect(parsed.summary.total).toBe(3);
    expect(parsed.results[1].warnings).toHaveLength(1);
    expect(parsed.results[2].errors).toHaveLength(1);
    expect(parsed.results[0].verification).toEqual({
      level: "format_only",
      mcaVerified: false,
    });
  });
});
