import {
  pgTable,
  uuid,
  text,
  integer,
  timestamp,
  index,
  pgEnum,
  varchar,
} from "drizzle-orm/pg-core";
import { users } from "./users";

export const product_type = pgEnum("product_type", ["coffee", "vinyl"]);

export const order_status = pgEnum("order_status", [
  "pending",
  "confirmed",
  "processing",
  "shipped",
  "delivered",
  "cancelled",
]);

export const orders = pgTable(
  "orders",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    order_number: varchar("order_number", { length: 20 }).notNull().unique(),
    user_id: uuid("user_id").references(() => users.id, {
      onDelete: "cascade",
    }),
    guest_email: varchar("guest_email", { length: 255 }),
    status: order_status("status").notNull().default("pending"),
    total: integer("total").notNull(),
    shipping_address: text("shipping_address"),
    created_at: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updated_at: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    index("idx_orders_user_id").on(table.user_id),
    index("idx_orders_status").on(table.status),
    index("idx_orders_order_number").on(table.order_number),
  ]
);

export const order_items = pgTable(
  "order_items",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    order_id: uuid("order_id")
      .notNull()
      .references(() => orders.id, { onDelete: "cascade" }),
    product_type: product_type("product_type").notNull(),
    product_id: uuid("product_id").notNull(),
    product_name: varchar("product_name", { length: 255 }).notNull(),
    quantity: integer("quantity").notNull(),
    unit_price: integer("unit_price").notNull(),
    created_at: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [index("idx_order_items_order_id").on(table.order_id)]
);
