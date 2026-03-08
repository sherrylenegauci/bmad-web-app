import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as users from "./schema/users";
import * as products from "./schema/products";
import * as moods from "./schema/moods";
import * as orders from "./schema/orders";
import * as subscriptions from "./schema/subscriptions";
import * as support from "./schema/support";
import * as passwordResetTokens from "./schema/password-reset-tokens";

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL environment variable is required");
}

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export const db = drizzle(pool, {
  schema: {
    ...users,
    ...products,
    ...moods,
    ...orders,
    ...subscriptions,
    ...support,
    ...passwordResetTokens,
  },
});
