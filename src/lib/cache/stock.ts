import { db } from "@/lib/db";
import { coffee_products, vinyl_records } from "@/lib/db/schema/products";
import { eq } from "drizzle-orm";

const STOCK_CACHE_TTL = 30; // seconds
const NOT_FOUND_CACHE_TTL = 60; // seconds
const NOT_FOUND_SENTINEL = -1;

type ProductType = "coffee" | "vinyl";

function cacheKey(type: ProductType, slug: string): string {
  return `stock:${type}:${slug}`;
}

async function getRedisClient() {
  try {
    const { redis } = await import("@/lib/redis");
    return redis;
  } catch {
    return null;
  }
}

async function getStockFromDb(
  type: ProductType,
  slug: string
): Promise<number | null> {
  if (type === "coffee") {
    const [row] = await db
      .select({ stock_level: coffee_products.stock_level })
      .from(coffee_products)
      .where(eq(coffee_products.slug, slug));
    return row?.stock_level ?? null;
  }

  const [row] = await db
    .select({ stock_level: vinyl_records.stock_level })
    .from(vinyl_records)
    .where(eq(vinyl_records.slug, slug));
  return row?.stock_level ?? null;
}

export async function getStockLevel(
  type: ProductType,
  slug: string
): Promise<number | null> {
  const key = cacheKey(type, slug);

  // Try Redis cache first
  const redis = await getRedisClient();
  if (redis) {
    try {
      const cached = await redis.get<number>(key);
      if (cached !== null && cached !== undefined) {
        const parsed = Number(cached);
        if (!isNaN(parsed)) {
          return parsed === NOT_FOUND_SENTINEL ? null : parsed;
        }
      }
    } catch {
      // Redis unavailable — fall through to DB
    }
  }

  // Fall back to database
  const stockLevel = await getStockFromDb(type, slug);

  // Write back to cache if Redis is available
  if (redis) {
    try {
      if (stockLevel !== null) {
        await redis.set(key, stockLevel, { ex: STOCK_CACHE_TTL });
      } else {
        // Cache negative lookups to prevent DB hammering on nonexistent slugs
        await redis.set(key, NOT_FOUND_SENTINEL, { ex: NOT_FOUND_CACHE_TTL });
      }
    } catch {
      // Redis unavailable — ignore
    }
  }

  return stockLevel;
}

export async function invalidateStockCache(
  type: ProductType,
  slug: string
): Promise<void> {
  const key = cacheKey(type, slug);
  const redis = await getRedisClient();
  if (redis) {
    try {
      await redis.del(key);
    } catch {
      // Redis unavailable — ignore
    }
  }
}
