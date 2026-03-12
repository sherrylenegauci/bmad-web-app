import {
  pgTable,
  uuid,
  integer,
  timestamp,
  index,
  uniqueIndex,
  pgEnum,
} from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { users } from "./users";

export const subscription_plan = pgEnum("subscription_plan", [
  "explorer",
  "enthusiast",
  "connoisseur",
]);

export const subscription_status = pgEnum("subscription_status", [
  "active",
  "paused",
  "cancelled",
]);

export const subscriptions = pgTable(
  "subscriptions",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    user_id: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    plan: subscription_plan("plan").notNull(),
    status: subscription_status("status").notNull().default("active"),
    price: integer("price").notNull(),
    next_delivery_at: timestamp("next_delivery_at", {
      withTimezone: true,
    }),
    created_at: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updated_at: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    index("idx_subscriptions_user_id").on(table.user_id),
    index("idx_subscriptions_status").on(table.status),
    uniqueIndex("idx_subscriptions_user_active")
      .on(table.user_id)
      .where(sql`status IN ('active', 'paused')`),
  ]
);
