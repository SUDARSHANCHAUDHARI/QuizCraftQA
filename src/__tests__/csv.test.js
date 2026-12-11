import { describe, it, expect } from "vitest";
import { toCsvCell } from "../csv.js";

describe("toCsvCell", () => {
  it("quotes plain text and doubles inner quotes", () => {
    expect(toCsvCell('say "hi"')).toBe('"say ""hi"""');
  });

  it("neutralises formula-leading text", () => {
    expect(toCsvCell("=HYPERLINK(\"x\")")).toBe('"\'=HYPERLINK(""x"")"');
    expect(toCsvCell("+1")).toBe("\"'+1\"");
    expect(toCsvCell("-2")).toBe("\"'-2\"");
    expect(toCsvCell("@SUM(A1)")).toBe("\"'@SUM(A1)\"");
  });

  it("handles booleans, null and undefined", () => {
    expect(toCsvCell(true)).toBe('"true"');
    expect(toCsvCell(null)).toBe('""');
    expect(toCsvCell(undefined)).toBe('""');
  });
});
