import { cache } from "react"
import { db } from "@/lib/db"
import { moods } from "@/lib/db/schema/moods"
import { eq } from "drizzle-orm"
import { notFound } from "next/navigation"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import type { Metadata } from "next"

export const dynamic = "force-dynamic"

const getMoodBySlug = cache(async (slug: string) => {
  const [mood] = await db
    .select()
    .from(moods)
    .where(eq(moods.slug, slug))
  return mood ?? null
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
    title: `${mood.name} | Moods | Brew & Bass`,
    description: mood.description,
  }
}

export default async function MoodDetailPage({
  params,
}: MoodDetailPageProps) {
  const { slug } = await params
  const mood = await getMoodBySlug(slug)

  if (!mood) notFound()

  return (
    <div className="min-h-screen bg-background">
      {/* Mood accent banner */}
      <div
        className="h-32 sm:h-40"
        style={{
          background: `linear-gradient(135deg, ${mood.colour}, ${darkenColour(mood.colour, 0.25)})`,
        }}
      />

      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <Link
          href="/moods"
          className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Moods
        </Link>

        <h1 className="font-editorial text-3xl sm:text-4xl font-semibold tracking-tight">
          {mood.name}
        </h1>
        <p className="mt-3 text-lg text-muted-foreground leading-relaxed">
          {mood.description}
        </p>

        <div className="mt-10 rounded-xl border border-border bg-card p-8 text-center">
          <p className="text-muted-foreground">
            Pairings coming soon
          </p>
        </div>
      </div>
    </div>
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
