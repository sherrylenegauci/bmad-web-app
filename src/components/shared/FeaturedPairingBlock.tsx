import Link from "next/link"
import { db } from "@/lib/db"
import { moods, mood_pairings } from "@/lib/db/schema/moods"
import { eq, count, asc } from "drizzle-orm"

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
    <section className="w-full">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold tracking-tight">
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
            <Link
              key={mood.id}
              href={`/moods/${mood.slug}`}
              className="group relative flex flex-col justify-end overflow-hidden rounded-xl p-6 text-white transition-shadow hover:shadow-[var(--shadow-elevated)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              style={{
                background: `linear-gradient(135deg, ${mood.colour}, ${darkenColour(mood.colour, 0.3)})`,
                minHeight: "12rem",
              }}
            >
              <h3 className="font-editorial text-xl font-semibold leading-snug group-hover:opacity-90">
                {mood.name}
              </h3>
              <p className="mt-1 font-body text-sm leading-relaxed opacity-90 line-clamp-2">
                {mood.description}
              </p>
              <span className="mt-3 inline-flex w-fit items-center rounded-full bg-white/20 px-3 py-1 text-xs font-medium backdrop-blur-sm">
                {mood.pairingCount} {mood.pairingCount === 1 ? "pairing" : "pairings"}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

function darkenColour(hex: string, factor: number): string {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)

  const dr = Math.round(r * (1 - factor))
  const dg = Math.round(g * (1 - factor))
  const db = Math.round(b * (1 - factor))

  return `#${dr.toString(16).padStart(2, "0")}${dg.toString(16).padStart(2, "0")}${db.toString(16).padStart(2, "0")}`
}
