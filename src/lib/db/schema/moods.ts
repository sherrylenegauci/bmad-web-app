import {
  pgTable,
  uuid,
  varchar,
  text,
  timestamp,
  index,
} from "drizzle-orm/pg-core";
import { coffee_products, vinyl_records } from "./products";

export const moods = pgTable("moods", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: varchar("name", { length: 255 }).notNull().unique(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  description: text("description").notNull(),
  colour: varchar("colour", { length: 7 }).notNull(),
  created_at: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  updated_at: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const mood_pairings = pgTable(
  "mood_pairings",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    mood_id: uuid("mood_id")
      .notNull()
      .references(() => moods.id, { onDelete: "cascade" }),
    coffee_id: uuid("coffee_id")
      .notNull()
      .references(() => coffee_products.id, { onDelete: "cascade" }),
    vinyl_id: uuid("vinyl_id")
      .notNull()
      .references(() => vinyl_records.id, { onDelete: "cascade" }),
    description: text("description").notNull(),
    created_at: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updated_at: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    index("idx_mood_pairings_mood_id").on(table.mood_id),
    index("idx_mood_pairings_coffee_id").on(table.coffee_id),
    index("idx_mood_pairings_vinyl_id").on(table.vinyl_id),
  ]
);
