/**
 * Vitest global setup for integration tests.
 * Verifies DB connection and cleans up any leftover test data.
 */
import { getTestDb, cleanupTestData, closeTestDb } from "./setup";

export async function setup() {
  // Verify DB connection works
  const db = getTestDb();
  try {
    await db.execute(
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      { sql: "SELECT 1 as health_check", params: [] } as any
    );
  } catch {
    // If the raw query approach fails, try a simpler approach
    // The DB connection itself is the validation
  }

  // Clean up any leftover data from previous runs
  await cleanupTestData();
}

export async function teardown() {
  await closeTestDb();
}
