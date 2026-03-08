import Link from "next/link"
import { db } from "@/lib/db"
import { moods, mood_pairings } from "@/lib/db/schema/moods"
import { eq, count, asc } from "drizzle-orm"
import { MoodCollectionCard } from "@/components/shared/MoodCollectionCard"

export async function FeaturedPairingBlock() {
  const results = await db
    .select({
      id: moods.id,
      name: moods.name,
      slug: moods.slug,
      description: moods.description,
      colour: moods.colour,
      pairingCount: count(mood_pairings.id),
    })
    .from(moods)
    .leftJoin(mood_pairings, eq(moods.id, mood_pairings.mood_id))
    .groupBy(moods.id, moods.name, moods.slug, moods.description, moods.colour)
    .orderBy(asc(moods.name))
    .limit(3)

  if (results.length === 0) return null

  return (
    <section aria-labelledby="featured-moods-heading" className="w-full">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <h2
              id="featured-moods-heading"
              className="font-editorial text-2xl sm:text-3xl font-semibold tracking-tight"
            >
              Discover by Mood
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Curated coffee &amp; vinyl pairings for every moment.
            </p>
          </div>
          <Link
            href="/moods"
            className="text-sm font-medium text-[var(--color-brand-accent)] transition-colors hover:text-[var(--color-brand-accent-hover)]"
          >
            View all
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((mood) => (
            <MoodCollectionCard
              key={mood.id}
              mood={{
                name: mood.name,
                slug: mood.slug,
                description: mood.description,
                colour: mood.colour,
                pairingCount: mood.pairingCount,
              }}
              className="min-h-[12rem] justify-end"
            />
          ))}
        </div>
      </div>
    </section>
  )
}
