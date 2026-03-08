import { db } from "@/lib/db"
import { moods, mood_pairings } from "@/lib/db/schema/moods"
import { eq, count, asc } from "drizzle-orm"
import { MoodCollectionCard } from "@/components/shared/MoodCollectionCard"
import type { Metadata } from "next"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "Discover Your Mood | Brew & Bass",
  description:
    "Browse curated mood collections pairing specialty coffee with vinyl records for every vibe.",
}

export default async function MoodsPage() {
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

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="font-editorial text-3xl sm:text-4xl font-semibold tracking-tight">
            Discover Your Mood
          </h1>
          <p className="mt-2 text-muted-foreground">
            Curated coffee &amp; vinyl pairings for every moment and feeling.
          </p>
        </div>

        {results.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <p className="text-lg text-muted-foreground">
              No mood collections available at the moment.
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Check back soon for curated pairings.
            </p>
          </div>
        ) : (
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
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
