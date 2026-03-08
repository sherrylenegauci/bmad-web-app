import { db } from "@/lib/db"
import { coffee_products, vinyl_records } from "@/lib/db/schema/products"
import { ilike, inArray, gte, lte, and, or, count, asc } from "drizzle-orm"
import type { SQL } from "drizzle-orm"

const DEFAULT_PAGE_SIZE = 12
const MAX_PAGE_SIZE = 48

function escapeLikePattern(input: string): string {
  return input.replace(/[%_\\]/g, (ch) => `\\${ch}`)
}

export interface CoffeeSearchParams {
  q?: string
  origin?: string[]
  roast_profile?: string[]
  minPrice?: number // in pence
  maxPrice?: number // in pence
  page?: number
  pageSize?: number
}

export interface VinylSearchParams {
  q?: string
  genre?: string[]
  artist?: string[]
  minPrice?: number // in pence
  maxPrice?: number // in pence
  page?: number
  pageSize?: number
}

export interface PaginatedResult<T> {
  items: T[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}

export async function searchCoffee(
  params: CoffeeSearchParams
): Promise<PaginatedResult<typeof coffee_products.$inferSelect>> {
  const {
    q,
    origin,
    roast_profile,
    minPrice,
    maxPrice,
    page = 1,
    pageSize: rawPageSize = DEFAULT_PAGE_SIZE,
  } = params

  const pageSize = Math.min(Math.max(1, rawPageSize), MAX_PAGE_SIZE)
  const conditions: SQL[] = []

  if (q && q.trim()) {
    const searchTerm = `%${escapeLikePattern(q.trim())}%`
    conditions.push(
      or(
        ilike(coffee_products.name, searchTerm),
        ilike(coffee_products.origin, searchTerm),
        ilike(coffee_products.roast_profile, searchTerm),
        ilike(coffee_products.tasting_notes, searchTerm),
        ilike(coffee_products.description, searchTerm)
      )!
    )
  }

  if (origin && origin.length > 0) {
    conditions.push(inArray(coffee_products.origin, origin))
  }

  if (roast_profile && roast_profile.length > 0) {
    conditions.push(inArray(coffee_products.roast_profile, roast_profile))
  }

  if (minPrice !== undefined) {
    conditions.push(gte(coffee_products.price, minPrice))
  }

  if (maxPrice !== undefined) {
    conditions.push(lte(coffee_products.price, maxPrice))
  }

  const whereClause = conditions.length > 0 ? and(...conditions) : undefined

  const [totalResult, items] = await Promise.all([
    db
      .select({ count: count() })
      .from(coffee_products)
      .where(whereClause),
    db
      .select()
      .from(coffee_products)
      .where(whereClause)
      .orderBy(asc(coffee_products.name))
      .limit(pageSize)
      .offset((page - 1) * pageSize),
  ])

  const total = totalResult[0]?.count ?? 0

  return {
    items,
    total,
    page,
    pageSize,
    totalPages: Math.ceil(total / pageSize),
  }
}

export async function searchVinyl(
  params: VinylSearchParams
): Promise<PaginatedResult<typeof vinyl_records.$inferSelect>> {
  const {
    q,
    genre,
    artist,
    minPrice,
    maxPrice,
    page = 1,
    pageSize: rawPageSize = DEFAULT_PAGE_SIZE,
  } = params

  const pageSize = Math.min(Math.max(1, rawPageSize), MAX_PAGE_SIZE)
  const conditions: SQL[] = []

  if (q && q.trim()) {
    const searchTerm = `%${escapeLikePattern(q.trim())}%`
    conditions.push(
      or(
        ilike(vinyl_records.title, searchTerm),
        ilike(vinyl_records.artist, searchTerm),
        ilike(vinyl_records.genre, searchTerm),
        ilike(vinyl_records.description, searchTerm)
      )!
    )
  }

  if (genre && genre.length > 0) {
    conditions.push(inArray(vinyl_records.genre, genre))
  }

  if (artist && artist.length > 0) {
    conditions.push(inArray(vinyl_records.artist, artist))
  }

  if (minPrice !== undefined) {
    conditions.push(gte(vinyl_records.price, minPrice))
  }

  if (maxPrice !== undefined) {
    conditions.push(lte(vinyl_records.price, maxPrice))
  }

  const whereClause = conditions.length > 0 ? and(...conditions) : undefined

  const [totalResult, items] = await Promise.all([
    db
      .select({ count: count() })
      .from(vinyl_records)
      .where(whereClause),
    db
      .select()
      .from(vinyl_records)
      .where(whereClause)
      .orderBy(asc(vinyl_records.title))
      .limit(pageSize)
      .offset((page - 1) * pageSize),
  ])

  const total = totalResult[0]?.count ?? 0

  return {
    items,
    total,
    page,
    pageSize,
    totalPages: Math.ceil(total / pageSize),
  }
}
