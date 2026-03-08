import { describe, it, expect } from "vitest";
import { toISOString, fromISOString, formatDate, formatDateTime, formatOrderDate } from "./dates";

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

  describe("formatOrderDate", () => {
    it("formats a Date object to day month year", () => {
      const date = new Date("2026-03-07T10:30:00.000Z");
      const result = formatOrderDate(date);
      expect(result).toContain("March");
      expect(result).toContain("2026");
      expect(result).toContain("7");
    });

    it("accepts an ISO string", () => {
      const result = formatOrderDate("2026-12-25T00:00:00.000Z");
      expect(result).toContain("December");
      expect(result).toContain("2026");
      expect(result).toContain("25");
    });

    it("returns same format as formatDate", () => {
      const date = new Date("2026-06-15T12:00:00.000Z");
      expect(formatOrderDate(date)).toBe(formatDate(date));
    });
  });
});
