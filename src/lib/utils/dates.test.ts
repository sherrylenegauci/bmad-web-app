import { describe, it, expect } from "vitest";
import { toISOString, fromISOString, formatDate, formatDateTime } from "./dates";

describe("dates", () => {
  describe("toISOString", () => {
    it("converts date to ISO 8601 string", () => {
      const date = new Date("2026-03-07T10:30:00.000Z");
      expect(toISOString(date)).toBe("2026-03-07T10:30:00.000Z");
    });
  });

  describe("fromISOString", () => {
    it("parses ISO string to Date", () => {
      const date = fromISOString("2026-03-07T10:30:00.000Z");
      expect(date).toBeInstanceOf(Date);
      expect(date.getFullYear()).toBe(2026);
      expect(date.getMonth()).toBe(2); // March = 2
      expect(date.getDate()).toBe(7);
    });
  });

  describe("formatDate", () => {
    it("formats date in en-GB locale", () => {
      const date = new Date("2026-03-07T10:30:00.000Z");
      const result = formatDate(date);
      expect(result).toContain("March");
      expect(result).toContain("2026");
    });
  });

  describe("formatDateTime", () => {
    it("formats date and time in en-GB locale", () => {
      const date = new Date("2026-03-07T10:30:00.000Z");
      const result = formatDateTime(date);
      expect(result).toContain("March");
      expect(result).toContain("2026");
      expect(result).toMatch(/\d{2}:\d{2}/);
    });
  });
});
