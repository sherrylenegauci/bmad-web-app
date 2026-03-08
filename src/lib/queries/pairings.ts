import { db } from "@/lib/db"
import { mood_pairings, moods } from "@/lib/db/schema/moods"
import { coffee_products, vinyl_records } from "@/lib/db/schema/products"
import { eq } from "drizzle-orm"

export interface PairingResult {
  pairingId: string
  description: string
  moodName: string
  moodSlug: string
  moodColour: string
  product: {
    type: "coffee" | "vinyl"
    name: string
    slug: string
    price: number
    attribute: string
    imageUrl: string | null
  }
}

export async function getPairingsForCoffee(
  coffeeId: string
): Promise<PairingResult[]> {
  const rows = await db
    .select({
      pairingId: mood_pairings.id,
      description: mood_pairings.description,
      moodName: moods.name,
      moodSlug: moods.slug,
      moodColour: moods.colour,
      vinylTitle: vinyl_records.title,
      vinylSlug: vinyl_records.slug,
      vinylArtist: vinyl_records.artist,
      vinylPrice: vinyl_records.price,
      vinylImageUrl: vinyl_records.image_url,
    })
    .from(mood_pairings)
    .innerJoin(moods, eq(mood_pairings.mood_id, moods.id))
    .innerJoin(vinyl_records, eq(mood_pairings.vinyl_id, vinyl_records.id))
    .where(eq(mood_pairings.coffee_id, coffeeId))

  return rows.map((row) => ({
    pairingId: row.pairingId,
    description: row.description,
    moodName: row.moodName,
    moodSlug: row.moodSlug,
    moodColour: row.moodColour,
    product: {
      type: "vinyl" as const,
      name: row.vinylTitle,
      slug: row.vinylSlug,
      price: row.vinylPrice,
      attribute: row.vinylArtist,
      imageUrl: row.vinylImageUrl,
    },
  }))
}

export async function getPairingsForVinyl(
  vinylId: string
): Promise<PairingResult[]> {
  const rows = await db
    .select({
      pairingId: mood_pairings.id,
      description: mood_pairings.description,
      moodName: moods.name,
      moodSlug: moods.slug,
      moodColour: moods.colour,
      coffeeName: coffee_products.name,
      coffeeSlug: coffee_products.slug,
      coffeeOrigin: coffee_products.origin,
      coffeePrice: coffee_products.price,
      coffeeImageUrl: coffee_products.image_url,
    })
    .from(mood_pairings)
    .innerJoin(moods, eq(mood_pairings.mood_id, moods.id))
    .innerJoin(
      coffee_products,
      eq(mood_pairings.coffee_id, coffee_products.id)
    )
    .where(eq(mood_pairings.vinyl_id, vinylId))

  return rows.map((row) => ({
    pairingId: row.pairingId,
    description: row.description,
    moodName: row.moodName,
    moodSlug: row.moodSlug,
    moodColour: row.moodColour,
    product: {
      type: "coffee" as const,
      name: row.coffeeName,
      slug: row.coffeeSlug,
      price: row.coffeePrice,
      attribute: row.coffeeOrigin,
      imageUrl: row.coffeeImageUrl,
    },
  }))
}
