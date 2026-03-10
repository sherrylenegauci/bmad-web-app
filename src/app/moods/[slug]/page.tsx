import { cache } from "react"
import { db } from "@/lib/db"
import { moods, mood_pairings } from "@/lib/db/schema/moods"
import { coffee_products, vinyl_records } from "@/lib/db/schema/products"
import { eq, asc } from "drizzle-orm"
import { notFound } from "next/navigation"
import { darkenColour, contrastTextColour } from "@/lib/utils"
import type { Metadata } from "next"
import { MoodTabBar } from "@/components/shared/MoodTabBar"
import { PairingCard } from "@/components/shared/PairingCard"
import { Breadcrumbs } from "@/components/shared/Breadcrumbs"
import { BreadcrumbJsonLd } from "@/components/shared/BreadcrumbJsonLd"

export const dynamic = "force-dynamic"

const getMoodBySlug = cache(async (slug: string) => {
  const [mood] = await db
    .select()
    .from(moods)
    .where(eq(moods.slug, slug))
  return mood ?? null
})

const getAllMoods = cache(async () => {
  return db
    .select({
      name: moods.name,
      slug: moods.slug,
      colour: moods.colour,
    })
    .from(moods)
    .orderBy(asc(moods.name))
})

const getPairingsForMood = cache(async (moodId: string) => {
  return db
    .select({
      id: mood_pairings.id,
      description: mood_pairings.description,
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
    .innerJoin(coffee_products, eq(mood_pairings.coffee_id, coffee_products.id))
    .innerJoin(vinyl_records, eq(mood_pairings.vinyl_id, vinyl_records.id))
    .where(eq(mood_pairings.mood_id, moodId))
})

interface MoodDetailPageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({
  params,
}: MoodDetailPageProps): Promise<Metadata> {
  const { slug } = await params
  const mood = await getMoodBySlug(slug)

  if (!mood) {
    return { title: "Mood Not Found" }
  }

  return {
    title: `${mood.name} | Moods`,
    description: mood.description,
  }
}

export default async function MoodDetailPage({
  params,
}: MoodDetailPageProps) {
  const { slug } = await params
  const [mood, allMoods] = await Promise.all([
    getMoodBySlug(slug),
    getAllMoods(),
  ])

  if (!mood) notFound()

  const bannerTextColour = contrastTextColour(mood.colour)

  const pairingsRaw = await getPairingsForMood(mood.id)

  const pairings = pairingsRaw.map((row) => ({
    id: row.id,
    description: row.description,
    coffee: {
      id: row.coffee_id,
      name: row.coffee_name,
      slug: row.coffee_slug,
      origin: row.coffee_origin,
      price: row.coffee_price,
      stockLevel: row.coffee_stock_level,
      imageUrl: row.coffee_image_url,
    },
    vinyl: {
      id: row.vinyl_id,
      title: row.vinyl_title,
      slug: row.vinyl_slug,
      artist: row.vinyl_artist,
      price: row.vinyl_price,
      stockLevel: row.vinyl_stock_level,
      imageUrl: row.vinyl_image_url,
    },
  }))

  return (
    <div className="min-h-screen bg-background">
      {/* Mood accent banner */}
      <div
        className="flex h-32 items-end sm:h-40"
        style={{
          background: `linear-gradient(135deg, ${mood.colour}, ${darkenColour(mood.colour, 0.25)})`,
          color: bannerTextColour,
        }}
        role="banner"
        aria-label={`${mood.name} mood banner`}
      />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Breadcrumbs items={[
          { label: "Home", href: "/" },
          { label: "Moods", href: "/moods" },
          { label: mood.name },
        ]} />
        <BreadcrumbJsonLd items={[
          { label: "Home", href: "/" },
          { label: "Moods", href: "/moods" },
          { label: mood.name },
        ]} />

        <h1 className="font-editorial text-3xl sm:text-4xl font-semibold tracking-tight">
          {mood.name}
        </h1>
        <p className="mt-3 text-lg text-muted-foreground leading-relaxed">
          {mood.description}
        </p>

        <div className="mt-6">
          <MoodTabBar moods={allMoods} currentSlug={slug} />
        </div>

        {pairings.length === 0 ? (
          <div className="mt-10 rounded-xl border border-border bg-card p-8 text-center">
            <p className="text-muted-foreground">
              No pairings available for this mood yet.
            </p>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {pairings.map((pairing) => (
              <PairingCard
                key={pairing.id}
                pairing={pairing}
                moodSlug={slug}
                moodColour={mood.colour}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
