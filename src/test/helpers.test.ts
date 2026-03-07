import { describe, it, expect } from "vitest";
import { createMockResponse, createMockErrorResponse } from "./helpers";

describe("test helpers", () => {
  describe("createMockResponse", () => {
    it("creates a success response wrapper", () => {
      const result = createMockResponse({ id: "1" });
      expect(result.success).toBe(true);
      expect(result.data).toEqual({ id: "1" });
    });
  });

  describe("createMockErrorResponse", () => {
    it("creates an error response wrapper", () => {
      const result = createMockErrorResponse("NOT_FOUND", "Not found");
      expect(result.success).toBe(false);
      expect(result.error.code).toBe("NOT_FOUND");
      expect(result.error.message).toBe("Not found");
    });
  });
});
