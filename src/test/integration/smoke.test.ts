/**
 * Smoke integration test — validates the entire test infrastructure works.
 * Seeds data, queries products, and verifies the DB roundtrip.
 */
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { eq } from "drizzle-orm";
import { getTestDb, seedTestData, cleanupTestData } from "./setup";
import { coffee_products, vinyl_records } from "@/lib/db/schema/products";
import { users } from "@/lib/db/schema/users";
import { moods, mood_pairings } from "@/lib/db/schema/moods";
import { TEST_COFFEE, TEST_VINYL, TEST_USER_1, TEST_MOODS } from "./fixtures";

describe("Integration smoke test", () => {
  beforeAll(async () => {
    await cleanupTestData();
    await seedTestData();
  });

  afterAll(async () => {
    await cleanupTestData();
  });

  it("should query a seeded coffee product by ID", async () => {
    const db = getTestDb();
    const result = await db
      .select()
      .from(coffee_products)
      .where(eq(coffee_products.id, TEST_COFFEE[0].id));

    expect(result).toHaveLength(1);
    expect(result[0].name).toBe("Test Ethiopian Light");
    expect(result[0].price).toBe(1499);
    expect(result[0].stock_level).toBe(25);
  });

  it("should query a seeded vinyl record by ID", async () => {
    const db = getTestDb();
    const result = await db
      .select()
      .from(vinyl_records)
      .where(eq(vinyl_records.id, TEST_VINYL[0].id));

    expect(result).toHaveLength(1);
    expect(result[0].title).toBe("Test Jazz Album");
    expect(result[0].price).toBe(2999);
  });

  it("should query a seeded user by ID", async () => {
    const db = getTestDb();
    const result = await db
      .select()
      .from(users)
      .where(eq(users.id, TEST_USER_1.id));

    expect(result).toHaveLength(1);
    expect(result[0].email).toBe("integration-user1@test.com");
    expect(result[0].name).toBe("Integration User 1");
  });

  it("should have seeded all fixture data", async () => {
    const db = getTestDb();

    const coffeeCount = await db.select().from(coffee_products);
    expect(coffeeCount).toHaveLength(4);

    const vinylCount = await db.select().from(vinyl_records);
    expect(vinylCount).toHaveLength(4);

    const moodCount = await db.select().from(moods);
    expect(moodCount).toHaveLength(2);

    const pairingCount = await db.select().from(mood_pairings);
    expect(pairingCount).toHaveLength(4);
  });

  it("should have out-of-stock and last-item products", async () => {
    const db = getTestDb();

    const outOfStock = await db
      .select()
      .from(coffee_products)
      .where(eq(coffee_products.id, TEST_COFFEE[2].id));
    expect(outOfStock[0].stock_level).toBe(0);

    const lastItem = await db
      .select()
      .from(coffee_products)
      .where(eq(coffee_products.id, TEST_COFFEE[3].id));
    expect(lastItem[0].stock_level).toBe(1);
  });

  it("should have mood pairings linking coffee and vinyl", async () => {
    const db = getTestDb();
    const pairings = await db
      .select()
      .from(mood_pairings)
      .where(eq(mood_pairings.mood_id, TEST_MOODS[0].id));

    expect(pairings).toHaveLength(2);
    expect(pairings.map((p) => p.coffee_id)).toContain(TEST_COFFEE[0].id);
    expect(pairings.map((p) => p.vinyl_id)).toContain(TEST_VINYL[0].id);
  });
});
