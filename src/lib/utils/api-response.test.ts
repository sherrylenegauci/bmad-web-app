import { describe, it, expect } from "vitest";
import {
  successResponse,
  errorResponse,
  paginatedResponse,
  ERROR_CODES,
} from "./api-response";

describe("api-response", () => {
  describe("successResponse", () => {
    it("wraps data in success shape", () => {
      const result = successResponse({ id: "123", name: "Test" });
      expect(result).toEqual({
        success: true,
        data: { id: "123", name: "Test" },
      });
    });

    it("handles null data", () => {
      const result = successResponse(null);
      expect(result).toEqual({ success: true, data: null });
    });

    it("handles array data", () => {
      const result = successResponse([1, 2, 3]);
      expect(result).toEqual({ success: true, data: [1, 2, 3] });
    });
  });

  describe("errorResponse", () => {
    it("wraps code and message in error shape", () => {
      const result = errorResponse("NOT_FOUND", "User not found");
      expect(result).toEqual({
        success: false,
        error: { code: "NOT_FOUND", message: "User not found" },
      });
    });
  });

  describe("paginatedResponse", () => {
    it("wraps data with pagination metadata", () => {
      const items = [{ id: "1" }, { id: "2" }];
      const result = paginatedResponse(items, 1, 10, 25);
      expect(result).toEqual({
        success: true,
        data: items,
        pagination: { page: 1, pageSize: 10, total: 25 },
      });
    });

    it("handles empty data array", () => {
      const result = paginatedResponse([], 1, 10, 0);
      expect(result.data).toEqual([]);
      expect(result.pagination.total).toBe(0);
    });
  });

  describe("ERROR_CODES", () => {
    it("contains all standard error codes", () => {
      expect(ERROR_CODES.VALIDATION_ERROR).toBe("VALIDATION_ERROR");
      expect(ERROR_CODES.NOT_FOUND).toBe("NOT_FOUND");
      expect(ERROR_CODES.UNAUTHORIZED).toBe("UNAUTHORIZED");
      expect(ERROR_CODES.FORBIDDEN).toBe("FORBIDDEN");
      expect(ERROR_CODES.CONFLICT).toBe("CONFLICT");
      expect(ERROR_CODES.INTERNAL_ERROR).toBe("INTERNAL_ERROR");
    });
  });
});
