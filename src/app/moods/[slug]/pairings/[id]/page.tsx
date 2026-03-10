import { cache } from "react"
import { db } from "@/lib/db"
import { moods, mood_pairings } from "@/lib/db/schema/moods"
import { coffee_products, vinyl_records } from "@/lib/db/schema/products"
import { eq } from "drizzle-orm"
import { notFound } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { darkenColour } from "@/lib/utils"
import { BLUR_DATA_URL } from "@/lib/constants"
import type { Metadata } from "next"
import { PriceDisplay } from "@/components/shared/PriceDisplay"
import { Breadcrumbs } from "@/components/shared/Breadcrumbs"
import { BreadcrumbJsonLd } from "@/components/shared/BreadcrumbJsonLd"
import { StockIndicator } from "@/components/shared/StockIndicator"
import { AddPairingToCartButton } from "@/components/shared/AddPairingToCartButton"

export const dynamic = "force-dynamic"

const getPairingById = cache(async (id: string) => {
  const rows = await db
    .select({
      id: mood_pairings.id,
      description: mood_pairings.description,
      coffee_id: mood_pairings.coffee_id,
      vinyl_id: mood_pairings.vinyl_id,
      mood_id: moods.id,
      mood_name: moods.name,
      mood_slug: moods.slug,
      mood_colour: moods.colour,
      coffee_name: coffee_products.name,
      coffee_slug: coffee_products.slug,
      coffee_origin: coffee_products.origin,
      coffee_roast_profile: coffee_products.roast_profile,
      coffee_tasting_notes: coffee_products.tasting_notes,
      coffee_price: coffee_products.price,
      coffee_stock_level: coffee_products.stock_level,
      coffee_image_url: coffee_products.image_url,
      vinyl_title: vinyl_records.title,
      vinyl_slug: vinyl_records.slug,
      vinyl_artist: vinyl_records.artist,
      vinyl_genre: vinyl_records.genre,
      vinyl_price: vinyl_records.price,
      vinyl_stock_level: vinyl_records.stock_level,
      vinyl_image_url: vinyl_records.image_url,
    })
    .from(mood_pairings)
    .innerJoin(moods, eq(mood_pairings.mood_id, moods.id))
    .innerJoin(coffee_products, eq(mood_pairings.coffee_id, coffee_products.id))
    .innerJoin(vinyl_records, eq(mood_pairings.vinyl_id, vinyl_records.id))
    .where(eq(mood_pairings.id, id))

  return rows[0] ?? null
})

interface PairingDetailPageProps {
  params: Promise<{ slug: string; id: string }>
}

export async function generateMetadata({
  params,
}: PairingDetailPageProps): Promise<Metadata> {
  const { id } = await params
  const pairing = await getPairingById(id)

  if (!pairing) {
    return { title: "Pairing Not Found" }
  }

  return {
    title: `${pairing.coffee_name} × ${pairing.vinyl_title} | ${pairing.mood_name}`,
    description: pairing.description,
  }
}

export default async function PairingDetailPage({
  params,
}: PairingDetailPageProps) {
  const { id } = await params
  const pairing = await getPairingById(id)

  if (!pairing) notFound()

  return (
    <div className="min-h-screen bg-background">
      {/* Mood accent banner */}
      <div
        className="h-24 sm:h-32"
        style={{
          background: `linear-gradient(135deg, ${pairing.mood_colour}, ${darkenColour(pairing.mood_colour, 0.25)})`,
        }}
      />

      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <Breadcrumbs items={[
          { label: "Home", href: "/" },
          { label: "Moods", href: "/moods" },
          { label: pairing.mood_name, href: `/moods/${pairing.mood_slug}` },
          { label: `${pairing.coffee_name} × ${pairing.vinyl_title}` },
        ]} />
        <BreadcrumbJsonLd items={[
          { label: "Home", href: "/" },
          { label: "Moods", href: "/moods" },
          { label: pairing.mood_name, href: `/moods/${pairing.mood_slug}` },
          { label: `${pairing.coffee_name} × ${pairing.vinyl_title}` },
        ]} />

        {/* Pairing description */}
        <p className="font-editorial text-xl sm:text-2xl leading-relaxed tracking-tight">
          {pairing.description}
        </p>

        {/* Add pairing to cart */}
        <div className="mt-6 max-w-sm">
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

        {/* Products grid */}
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {/* Coffee section */}
          <div className="overflow-hidden rounded-xl bg-card ring-1 ring-foreground/10">
            {pairing.coffee_image_url ? (
              <div className="relative aspect-[4/3]">
                <Image
                  src={pairing.coffee_image_url}
                  alt={`${pairing.coffee_name} coffee`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  placeholder="blur"
                  blurDataURL={BLUR_DATA_URL}
                />
              </div>
            ) : (
              <div
                className="aspect-[4/3]"
                style={{
                  background: `linear-gradient(135deg, ${pairing.mood_colour}33, ${pairing.mood_colour}66)`,
                }}
                role="img"
                aria-label={`${pairing.coffee_name} coffee`}
              />
            )}
            <div className="flex flex-col gap-2 p-5">
              <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Coffee
              </span>
              <h2 className="text-lg font-semibold">{pairing.coffee_name}</h2>
              <p className="text-sm text-muted-foreground">
                {pairing.coffee_origin} · {pairing.coffee_roast_profile}
              </p>
              <p className="text-sm text-muted-foreground">
                {pairing.coffee_tasting_notes}
              </p>
              <div className="mt-2 flex items-center justify-between">
                <PriceDisplay pence={pairing.coffee_price} className="text-base" />
                <StockIndicator stockLevel={pairing.coffee_stock_level} />
              </div>
              <Link
                href={`/products/coffee/${pairing.coffee_slug}`}
                className="mt-3 inline-flex items-center text-sm font-medium transition-colors hover:text-[var(--color-brand-accent)]"
                style={{ color: pairing.mood_colour }}
              >
                View Product →
              </Link>
            </div>
          </div>

          {/* Vinyl section */}
          <div className="overflow-hidden rounded-xl bg-card ring-1 ring-foreground/10">
            {pairing.vinyl_image_url ? (
              <div className="relative aspect-[4/3]">
                <Image
                  src={pairing.vinyl_image_url}
                  alt={`${pairing.vinyl_title} vinyl record`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  placeholder="blur"
                  blurDataURL={BLUR_DATA_URL}
                />
              </div>
            ) : (
              <div
                className="aspect-[4/3]"
                style={{
                  background: `linear-gradient(225deg, ${pairing.mood_colour}33, ${pairing.mood_colour}66)`,
                }}
                role="img"
                aria-label={`${pairing.vinyl_title} vinyl record`}
              />
            )}
            <div className="flex flex-col gap-2 p-5">
              <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Vinyl
              </span>
              <h2 className="text-lg font-semibold">{pairing.vinyl_title}</h2>
              <p className="text-sm text-muted-foreground">
                {pairing.vinyl_artist} · {pairing.vinyl_genre}
              </p>
              <div className="mt-2 flex items-center justify-between">
                <PriceDisplay pence={pairing.vinyl_price} className="text-base" />
                <StockIndicator stockLevel={pairing.vinyl_stock_level} />
              </div>
              <Link
                href={`/products/vinyl/${pairing.vinyl_slug}`}
                className="mt-3 inline-flex items-center text-sm font-medium transition-colors hover:text-[var(--color-brand-accent)]"
                style={{ color: pairing.mood_colour }}
              >
                View Product →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
