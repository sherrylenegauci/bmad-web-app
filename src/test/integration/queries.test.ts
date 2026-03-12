/**
 * Story 9.4: Query Filter Integration Tests
 * Tests searchCoffee and searchVinyl with real database queries.
 */
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { getTestDb, seedTestData, cleanupTestData } from "./setup";
import { coffee_products } from "@/lib/db/schema/products";
import { searchCoffee, searchVinyl } from "@/lib/queries/products";
import { TEST_COFFEE, TEST_VINYL } from "./fixtures";

describe("Query filter integration tests", () => {
  beforeAll(async () => {
    await cleanupTestData();
    await seedTestData();

    // Add extra coffee products for richer filter tests
    const db = getTestDb();
    await db.insert(coffee_products).values([
      {
        id: "a0000000-0000-4000-a000-100000000010",
        name: "Extra Ethiopian Dark",
        slug: "extra-ethiopian-dark",
        origin: "Ethiopia",
        roast_profile: "Dark",
        tasting_notes: "Cocoa, spice",
        description: "A bold Ethiopian dark roast",
        price: 1599,
        stock_level: 10,
        image_url: "https://example.com/extra1.jpg",
      },
      {
        id: "a0000000-0000-4000-a000-100000000011",
        name: "Extra Colombian Light",
        slug: "extra-colombian-light",
        origin: "Colombia",
        roast_profile: "Light",
        tasting_notes: "Citrus, floral",
        description: "A delicate Colombian light roast",
        price: 1399,
        stock_level: 8,
        image_url: "https://example.com/extra2.jpg",
      },
      {
        id: "a0000000-0000-4000-a000-100000000012",
        name: "Extra Kenya Medium",
        slug: "extra-kenya-medium",
        origin: "Kenya",
        roast_profile: "Medium",
        tasting_notes: "Berry, tomato",
        description: "A fruity Kenyan medium roast",
        price: 1799,
        stock_level: 12,
        image_url: "https://example.com/extra3.jpg",
      },
      {
        id: "a0000000-0000-4000-a000-100000000013",
        name: "Extra Guatemala Dark",
        slug: "extra-guatemala-dark",
        origin: "Guatemala",
        roast_profile: "Dark",
        tasting_notes: "Smoke, chocolate",
        description: "A smoky Guatemalan dark roast",
        price: 1499,
        stock_level: 6,
        image_url: "https://example.com/extra4.jpg",
      },
    ]);
  });

  afterAll(async () => {
    await cleanupTestData();
  });

  describe("searchCoffee — single filter (AC #4)", () => {
    it("should filter by origin", async () => {
      const result = await searchCoffee({ origin: ["Ethiopia"] });

      expect(result.items.length).toBeGreaterThanOrEqual(1);
      for (const item of result.items) {
        expect(item.origin).toBe("Ethiopia");
      }
      // Should include TEST_COFFEE[0] (Ethiopian Light) and Extra Ethiopian Dark
      expect(result.items.map((i) => i.id)).toContain(TEST_COFFEE[0].id);
    });

    it("should filter by roast profile", async () => {
      const result = await searchCoffee({ roast_profile: ["Light"] });

      expect(result.items.length).toBeGreaterThanOrEqual(1);
      for (const item of result.items) {
        expect(item.roast_profile).toBe("Light");
      }
    });

    it("should filter by multiple origins", async () => {
      const result = await searchCoffee({
        origin: ["Ethiopia", "Colombia"],
      });

      expect(result.items.length).toBeGreaterThanOrEqual(2);
      for (const item of result.items) {
        expect(["Ethiopia", "Colombia"]).toContain(item.origin);
      }
    });

    it("should filter by price range", async () => {
      const result = await searchCoffee({
        minPrice: 1400,
        maxPrice: 1600,
      });

      for (const item of result.items) {
        expect(item.price).toBeGreaterThanOrEqual(1400);
        expect(item.price).toBeLessThanOrEqual(1600);
      }
    });
  });

  describe("searchCoffee — combined filters (AC #5)", () => {
    it("should combine origin AND roast_profile with AND logic", async () => {
      const result = await searchCoffee({
        origin: ["Ethiopia"],
        roast_profile: ["Light"],
      });

      // Only TEST_COFFEE[0] matches (Ethiopian Light)
      expect(result.items).toHaveLength(1);
      expect(result.items[0].origin).toBe("Ethiopia");
      expect(result.items[0].roast_profile).toBe("Light");
    });

    it("should return empty array for non-matching combined filters", async () => {
      const result = await searchCoffee({
        origin: ["Guatemala"],
        roast_profile: ["Light"],
      });

      expect(result.items).toHaveLength(0);
      expect(result.total).toBe(0);
    });
  });

  describe("searchCoffee — text search", () => {
    it("should match case-insensitively via ilike", async () => {
      const result = await searchCoffee({ q: "ethiopian" });

      expect(result.items.length).toBeGreaterThanOrEqual(1);
      // All results should have "Ethiopian" or "ethiopian" somewhere
      for (const item of result.items) {
        const combined = `${item.name} ${item.origin} ${item.roast_profile} ${item.tasting_notes} ${item.description}`;
        expect(combined.toLowerCase()).toContain("ethiopian");
      }
    });

    it("should match partial text", async () => {
      const result = await searchCoffee({ q: "blueberry" });

      // TEST_COFFEE[0] has tasting_notes: "Blueberry, jasmine"
      expect(result.items.length).toBeGreaterThanOrEqual(1);
    });

    it("should return all products for empty search", async () => {
      const result = await searchCoffee({});

      // 4 original + 4 extra = 8
      expect(result.total).toBe(8);
    });
  });

  describe("searchCoffee — SQL injection prevention (AC #6)", () => {
    it("should escape % wildcard character", async () => {
      const result = await searchCoffee({ q: "%" });

      // % should be escaped — should NOT return all products
      // (it would only match products with literal % in their text)
      expect(result.items).toHaveLength(0);
    });

    it("should escape _ wildcard character", async () => {
      const result = await searchCoffee({ q: "_" });

      // _ should be escaped — should NOT match single characters
      expect(result.items).toHaveLength(0);
    });

    it("should handle SQL injection attempt safely", async () => {
      const result = await searchCoffee({
        q: "'; DROP TABLE coffee_products; --",
      });

      // Should return empty, not error
      expect(result.items).toHaveLength(0);

      // Verify table still exists by querying it
      const db = getTestDb();
      const products = await db.select().from(coffee_products);
      expect(products.length).toBeGreaterThan(0);
    });
  });

  describe("searchVinyl — filters", () => {
    it("should filter by genre", async () => {
      const result = await searchVinyl({ genre: ["Jazz"] });

      expect(result.items.length).toBeGreaterThanOrEqual(1);
      for (const item of result.items) {
        expect(item.genre).toBe("Jazz");
      }
      expect(result.items.map((i) => i.id)).toContain(TEST_VINYL[0].id);
    });

    it("should filter by artist", async () => {
      const result = await searchVinyl({ artist: ["Test Artist 1"] });

      expect(result.items).toHaveLength(1);
      expect(result.items[0].artist).toBe("Test Artist 1");
    });

    it("should combine genre and text search", async () => {
      const result = await searchVinyl({ genre: ["Jazz"], q: "jazz" });

      expect(result.items.length).toBeGreaterThanOrEqual(1);
      for (const item of result.items) {
        expect(item.genre).toBe("Jazz");
      }
    });

    it("should return all vinyl for empty search", async () => {
      const result = await searchVinyl({});

      expect(result.total).toBe(4);
    });
  });

  describe("Pagination", () => {
    it("should paginate coffee results", async () => {
      const page1 = await searchCoffee({ pageSize: 3, page: 1 });
      const page2 = await searchCoffee({ pageSize: 3, page: 2 });

      expect(page1.items).toHaveLength(3);
      expect(page1.page).toBe(1);
      expect(page1.pageSize).toBe(3);
      expect(page1.totalPages).toBe(Math.ceil(8 / 3));

      expect(page2.items.length).toBeGreaterThan(0);
      // No overlap between pages
      const page1Ids = page1.items.map((i) => i.id);
      const page2Ids = page2.items.map((i) => i.id);
      for (const id of page2Ids) {
        expect(page1Ids).not.toContain(id);
      }
    });
  });
});
