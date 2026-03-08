import {
  pgTable,
  uuid,
  varchar,
  text,
  integer,
  timestamp,
  index,
} from "drizzle-orm/pg-core";

export const coffee_products = pgTable(
  "coffee_products",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    name: varchar("name", { length: 255 }).notNull(),
    slug: varchar("slug", { length: 255 }).notNull().unique(),
    origin: varchar("origin", { length: 255 }).notNull(),
    roast_profile: varchar("roast_profile", { length: 100 }).notNull(),
    tasting_notes: text("tasting_notes").notNull(),
    description: text("description").notNull(),
    price: integer("price").notNull(),
    stock_level: integer("stock_level").notNull().default(0),
    image_url: text("image_url"),
    created_at: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updated_at: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    index("idx_coffee_products_slug").on(table.slug),
    index("idx_coffee_products_origin").on(table.origin),
    index("idx_coffee_products_roast_profile").on(table.roast_profile),
  ]
);

export const vinyl_records = pgTable(
  "vinyl_records",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    title: varchar("title", { length: 255 }).notNull(),
    slug: varchar("slug", { length: 255 }).notNull().unique(),
    artist: varchar("artist", { length: 255 }).notNull(),
    genre: varchar("genre", { length: 100 }).notNull(),
    description: text("description").notNull(),
    price: integer("price").notNull(),
    stock_level: integer("stock_level").notNull().default(0),
    image_url: text("image_url"),
    created_at: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updated_at: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    index("idx_vinyl_records_slug").on(table.slug),
    index("idx_vinyl_records_genre").on(table.genre),
    index("idx_vinyl_records_artist").on(table.artist),
  ]
);
