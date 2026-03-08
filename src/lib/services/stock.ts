import { db } from "@/lib/db"
import { coffee_products, vinyl_records } from "@/lib/db/schema/products"
import { eq, sql } from "drizzle-orm"

export interface StockCheckItem {
  productId: string
  productType: "coffee" | "vinyl"
  productName: string
  quantity: number
}

export interface UnavailableItem {
  productId: string
  productName: string
  requested: number
  available: number
}

export interface StockValidationResult {
  valid: boolean
  unavailableItems: UnavailableItem[]
}

export async function validateStock(
  items: StockCheckItem[]
): Promise<StockValidationResult> {
  const unavailableItems: UnavailableItem[] = []

  for (const item of items) {
    let stockLevel = 0

    if (item.productType === "coffee") {
      const rows = await db
        .select({ stock_level: coffee_products.stock_level })
        .from(coffee_products)
        .where(eq(coffee_products.id, item.productId))

      stockLevel = rows[0]?.stock_level ?? 0
    } else {
      const rows = await db
        .select({ stock_level: vinyl_records.stock_level })
        .from(vinyl_records)
        .where(eq(vinyl_records.id, item.productId))

      stockLevel = rows[0]?.stock_level ?? 0
    }

    if (stockLevel < item.quantity) {
      unavailableItems.push({
        productId: item.productId,
        productName: item.productName,
        requested: item.quantity,
        available: stockLevel,
      })
    }
  }

  return {
    valid: unavailableItems.length === 0,
    unavailableItems,
  }
}

export async function decrementStock(
  items: StockCheckItem[]
): Promise<void> {
  for (const item of items) {
    if (item.productType === "coffee") {
      await db
        .update(coffee_products)
        .set({
          stock_level: sql`${coffee_products.stock_level} - ${item.quantity}`,
        })
        .where(eq(coffee_products.id, item.productId))
    } else {
      await db
        .update(vinyl_records)
        .set({
          stock_level: sql`${vinyl_records.stock_level} - ${item.quantity}`,
        })
        .where(eq(vinyl_records.id, item.productId))
    }
  }
}
