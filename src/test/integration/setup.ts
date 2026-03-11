/**
 * Integration test setup — provides real DB connection, seed helpers, and cleanup utilities.
 */
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { sql } from "drizzle-orm";
import { users } from "@/lib/db/schema/users";
import { coffee_products, vinyl_records } from "@/lib/db/schema/products";
import { moods, mood_pairings } from "@/lib/db/schema/moods";
import {
  TEST_USER_1,
  TEST_USER_2,
  TEST_COFFEE,
  TEST_VINYL,
  TEST_MOODS,
} from "./fixtures";

let pool: Pool | null = null;
let db: ReturnType<typeof drizzle> | null = null;

/**
 * Get or create a shared DB connection for integration tests.
 */
export function getTestDb() {
  if (!db) {
    const connectionString = process.env.DATABASE_URL;
    if (!connectionString) {
      throw new Error(
        "DATABASE_URL environment variable is required for integration tests"
      );
    }
    pool = new Pool({ connectionString });
    db = drizzle(pool);
  }
  return db;
}

/**
 * Truncate all tables in correct FK dependency order.
 * Uses TRUNCATE CASCADE for efficiency.
 */
export async function cleanupTestData() {
  const testDb = getTestDb();
  // Use DELETE in FK dependency order (child tables first).
  // TRUNCATE can block on concurrent connections; DELETE is safer here.
  await testDb.execute(sql`DELETE FROM order_items`);
  await testDb.execute(sql`DELETE FROM orders`);
  await testDb.execute(sql`DELETE FROM mood_pairings`);
  await testDb.execute(sql`DELETE FROM moods`);
  await testDb.execute(sql`DELETE FROM subscriptions`);
  await testDb.execute(sql`DELETE FROM password_reset_tokens`);
  await testDb.execute(sql`DELETE FROM support_requests`);
  await testDb.execute(sql`DELETE FROM sessions`);
  await testDb.execute(sql`DELETE FROM users`);
  await testDb.execute(sql`DELETE FROM coffee_products`);
  await testDb.execute(sql`DELETE FROM vinyl_records`);
}

/**
 * Seed known fixture data for integration tests.
 */
export async function seedTestData() {
  const testDb = getTestDb();

  // Always clean first to ensure idempotency
  await cleanupTestData();

  // Insert users
  await testDb.insert(users).values([TEST_USER_1, TEST_USER_2]);

  // Insert products
  await testDb.insert(coffee_products).values(TEST_COFFEE);
  await testDb.insert(vinyl_records).values(TEST_VINYL);

  // Insert moods
  await testDb.insert(moods).values(TEST_MOODS);

  // Insert mood pairings
  await testDb.insert(mood_pairings).values([
    {
      mood_id: TEST_MOODS[0].id,
      coffee_id: TEST_COFFEE[0].id,
      vinyl_id: TEST_VINYL[0].id,
      description: "Test pairing 1",
    },
    {
      mood_id: TEST_MOODS[0].id,
      coffee_id: TEST_COFFEE[1].id,
      vinyl_id: TEST_VINYL[1].id,
      description: "Test pairing 2",
    },
    {
      mood_id: TEST_MOODS[1].id,
      coffee_id: TEST_COFFEE[0].id,
      vinyl_id: TEST_VINYL[2].id,
      description: "Test pairing 3",
    },
    {
      mood_id: TEST_MOODS[1].id,
      coffee_id: TEST_COFFEE[3].id,
      vinyl_id: TEST_VINYL[3].id,
      description: "Test pairing 4",
    },
  ]);
}

/**
 * Close the DB connection pool. Call in globalTeardown or afterAll.
 */
export async function closeTestDb() {
  if (pool) {
    await pool.end();
    pool = null;
    db = null;
  }
}
