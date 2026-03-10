import { cache } from "react"
import Link from "next/link"
import Image from "next/image"
import { BLUR_DATA_URL } from "@/lib/constants"
import { db } from "@/lib/db"
import { moods, mood_pairings } from "@/lib/db/schema/moods"
import { coffee_products, vinyl_records } from "@/lib/db/schema/products"
import { eq, sql, count } from "drizzle-orm"
import { PriceDisplay } from "@/components/shared/PriceDisplay"
import { AddPairingToCartButton } from "@/components/shared/AddPairingToCartButton"

const getFeaturedPairing = cache(async () => {
  // Get total count first
  const [{ total }] = await db
    .select({ total: count() })
    .from(mood_pairings)

  if (total === 0) return null

  // Pick a deterministic "pairing of the week" based on the current week number
  const weekNumber = Math.floor(Date.now() / (7 * 24 * 60 * 60 * 1000))
  const offset = weekNumber % total

  const [pairing] = await db
    .select({
      id: mood_pairings.id,
      description: mood_pairings.description,
      mood_name: moods.name,
      mood_slug: moods.slug,
      mood_colour: moods.colour,
      coffee_id: coffee_products.id,
      coffee_name: coffee_products.name,
      coffee_slug: coffee_products.slug,
      coffee_origin: coffee_products.origin,
      coffee_price: coffee_products.price,
      coffee_stock_level: coffee_products.stock_level,
      coffee_image_url: coffee_products.image_url,
      vinyl_id: vinyl_records.id,
      vinyl_title: vinyl_records.title,
      vinyl_slug: vinyl_records.slug,
      vinyl_artist: vinyl_records.artist,
      vinyl_price: vinyl_records.price,
      vinyl_stock_level: vinyl_records.stock_level,
      vinyl_image_url: vinyl_records.image_url,
    })
    .from(mood_pairings)
    .innerJoin(moods, eq(mood_pairings.mood_id, moods.id))
    .innerJoin(coffee_products, eq(mood_pairings.coffee_id, coffee_products.id))
    .innerJoin(vinyl_records, eq(mood_pairings.vinyl_id, vinyl_records.id))
    .orderBy(sql`${mood_pairings.id}`)
    .limit(1)
    .offset(offset)

  return pairing ?? null
})

export async function FeaturedPairingBlock() {
  const pairing = await getFeaturedPairing()

  if (!pairing) return null

  return (
    <section aria-labelledby="featured-pairing-heading" className="w-full pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2
              id="featured-pairing-heading"
              className="font-editorial text-2xl sm:text-3xl font-semibold tracking-tight"
            >
              Pairing of the Week
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Our hand-picked coffee &amp; vinyl combination.
            </p>
          </div>
          <Link
            href="/moods"
            className="text-sm font-medium text-[var(--color-brand-accent)] transition-colors hover:text-[var(--color-brand-accent-hover)]"
          >
            Browse all moods
          </Link>
        </div>

        <div
          className="overflow-hidden rounded-2xl ring-1 ring-foreground/10"
          style={{ borderTop: `4px solid ${pairing.mood_colour}` }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* Product images side-by-side */}
            <div className="grid grid-cols-2">
              {pairing.coffee_image_url ? (
                <div className="relative aspect-square">
                  <Image
                    src={pairing.coffee_image_url}
                    alt={pairing.coffee_name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 50vw, 25vw"
                    placeholder="blur"
                    blurDataURL={BLUR_DATA_URL}
                  />
                </div>
              ) : (
                <div
                  className="aspect-square"
                  style={{ background: `linear-gradient(135deg, ${pairing.mood_colour}33, ${pairing.mood_colour}66)` }}
                />
              )}
              {pairing.vinyl_image_url ? (
                <div className="relative aspect-square">
                  <Image
                    src={pairing.vinyl_image_url}
                    alt={pairing.vinyl_title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 50vw, 25vw"
                    placeholder="blur"
                    blurDataURL={BLUR_DATA_URL}
                  />
                </div>
              ) : (
                <div
                  className="aspect-square"
                  style={{ background: `linear-gradient(225deg, ${pairing.mood_colour}33, ${pairing.mood_colour}66)` }}
                />
              )}
            </div>

            {/* Details */}
            <div className="flex flex-col justify-center gap-6 bg-card p-6 sm:p-8">
              <span
                className="inline-flex w-fit rounded-full px-3 py-1 text-xs font-medium"
                style={{ backgroundColor: `${pairing.mood_colour}18`, color: `color-mix(in srgb, ${pairing.mood_colour} 70%, black)` }}
              >
                {pairing.mood_name}
              </span>

              <p className="font-editorial text-lg leading-relaxed sm:text-xl">
                {pairing.description}
              </p>

              <div className="flex flex-col gap-3 sm:flex-row sm:gap-6">
                <div>
                  <p className="text-sm font-semibold">{pairing.coffee_name}</p>
                  <p className="text-xs text-muted-foreground">{pairing.coffee_origin}</p>
                  <PriceDisplay pence={pairing.coffee_price} className="mt-1 text-sm" />
                </div>
                <div className="hidden sm:block w-px bg-border" />
                <div>
                  <p className="text-sm font-semibold">{pairing.vinyl_title}</p>
                  <p className="text-xs text-muted-foreground">{pairing.vinyl_artist}</p>
                  <PriceDisplay pence={pairing.vinyl_price} className="mt-1 text-sm" />
                </div>
              </div>

              <div className="max-w-xs">
                <AddPairingToCartButton
                  coffee={{
                    productId: pairing.coffee_id,
                    productType: "coffee",
                    productName: pairing.coffee_name,
                    unitPrice: pairing.coffee_price,
                    slug: pairing.coffee_slug,
                    stockLevel: pairing.coffee_stock_level,
                  }}
                  vinyl={{
                    productId: pairing.vinyl_id,
                    productType: "vinyl",
                    productName: pairing.vinyl_title,
                    unitPrice: pairing.vinyl_price,
                    slug: pairing.vinyl_slug,
                    stockLevel: pairing.vinyl_stock_level,
                  }}
                />
              </div>

              <Link
                href={`/moods/${pairing.mood_slug}`}
                className="inline-flex items-center text-sm font-medium transition-colors hover:text-[var(--color-brand-accent)]"
                style={{ color: pairing.mood_colour }}
              >
                Explore {pairing.mood_name} pairings →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
