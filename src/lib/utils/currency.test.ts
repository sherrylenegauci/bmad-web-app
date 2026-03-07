import { describe, it, expect } from "vitest";
import { formatPenceToPounds, parsePoundsToPence } from "./currency";

describe("currency", () => {
  describe("formatPenceToPounds", () => {
    it("formats pence to GBP with pound sign", () => {
      expect(formatPenceToPounds(1299)).toBe("\u00A312.99");
    });

    it("formats zero pence", () => {
      expect(formatPenceToPounds(0)).toBe("\u00A30.00");
    });

    it("formats single digit pence", () => {
      expect(formatPenceToPounds(5)).toBe("\u00A30.05");
    });

    it("formats large amounts", () => {
      expect(formatPenceToPounds(99999)).toBe("\u00A3999.99");
    });
  });

  describe("parsePoundsToPence", () => {
    it("converts pounds to pence", () => {
      expect(parsePoundsToPence(12.99)).toBe(1299);
    });

    it("converts zero", () => {
      expect(parsePoundsToPence(0)).toBe(0);
    });

    it("rounds floating point correctly", () => {
      expect(parsePoundsToPence(10.5)).toBe(1050);
    });
  });
});
