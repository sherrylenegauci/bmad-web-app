import { describe, it, expect, vi, beforeEach } from "vitest";

// Mock the DB module
vi.mock("@/lib/db", () => ({
  db: {
    select: vi.fn(),
  },
}));

// Mock the redis module — simulate unavailability by default
vi.mock("@/lib/redis", () => ({
  redis: {
    get: vi.fn().mockResolvedValue(null),
    set: vi.fn().mockResolvedValue("OK"),
    del: vi.fn().mockResolvedValue(1),
  },
}));

// We need to mock drizzle-orm eq function
vi.mock("drizzle-orm", () => ({
  eq: vi.fn((_col: unknown, val: unknown) => ({ col: _col, val })),
}));

// Mock the products schema
vi.mock("@/lib/db/schema/products", () => ({
  coffee_products: {
    stock_level: "coffee_products.stock_level",
    slug: "coffee_products.slug",
  },
  vinyl_records: {
    stock_level: "vinyl_records.stock_level",
    slug: "vinyl_records.slug",
  },
}));

import { getStockLevel, invalidateStockCache } from "./stock";
import { db } from "@/lib/db";

function mockDbSelect(result: Array<{ stock_level: number }>) {
  const chain = {
    from: vi.fn().mockReturnValue({
      where: vi.fn().mockResolvedValue(result),
    }),
  };
  (db.select as ReturnType<typeof vi.fn>).mockReturnValue(chain);
  return chain;
}

describe("stock cache utilities", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("getStockLevel returns stock from DB when Redis cache misses", async () => {
    mockDbSelect([{ stock_level: 25 }]);

    const result = await getStockLevel("coffee", "ethiopian-yirgacheffe");
    expect(result).toBe(25);
  });

  it("getStockLevel returns null for nonexistent product", async () => {
    mockDbSelect([]);

    const result = await getStockLevel("coffee", "nonexistent");
    expect(result).toBeNull();
  });

  it("getStockLevel queries vinyl_records for vinyl type", async () => {
    mockDbSelect([{ stock_level: 15 }]);

    const result = await getStockLevel("vinyl", "kind-of-blue");
    expect(result).toBe(15);
  });

  it("getStockLevel returns cached value from Redis", async () => {
    const { redis } = await import("@/lib/redis");
    (redis.get as ReturnType<typeof vi.fn>).mockResolvedValueOnce(42);

    const result = await getStockLevel("coffee", "test-slug");
    expect(result).toBe(42);
    // DB should not be called when cache hits
    expect(db.select).not.toHaveBeenCalled();
  });

  it("getStockLevel falls back to DB when Redis throws", async () => {
    const { redis } = await import("@/lib/redis");
    (redis.get as ReturnType<typeof vi.fn>).mockRejectedValueOnce(
      new Error("Redis connection failed")
    );
    mockDbSelect([{ stock_level: 10 }]);

    const result = await getStockLevel("coffee", "test-slug");
    expect(result).toBe(10);
  });

  it("invalidateStockCache calls redis.del", async () => {
    const { redis } = await import("@/lib/redis");

    await invalidateStockCache("coffee", "test-slug");
    expect(redis.del).toHaveBeenCalledWith("stock:coffee:test-slug");
  });

  it("invalidateStockCache does not throw when Redis is unavailable", async () => {
    const { redis } = await import("@/lib/redis");
    (redis.del as ReturnType<typeof vi.fn>).mockRejectedValueOnce(
      new Error("Redis connection failed")
    );

    await expect(
      invalidateStockCache("vinyl", "test-slug")
    ).resolves.toBeUndefined();
  });
});
