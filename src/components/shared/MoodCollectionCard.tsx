import Link from "next/link"
import { cn } from "@/lib/utils"

interface MoodCollectionCardProps {
  mood: {
    name: string
    slug: string
    description: string
    colour: string
    pairingCount: number
  }
  className?: string
}

export function MoodCollectionCard({ mood, className }: MoodCollectionCardProps) {
  return (
    <Link
      href={`/moods/${mood.slug}`}
      aria-label={mood.name}
      className={cn(
        "group flex flex-col overflow-hidden rounded-xl text-white transition-shadow hover:shadow-[var(--shadow-elevated)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        className
      )}
      style={{
        background: `linear-gradient(135deg, ${mood.colour}, ${darkenColour(mood.colour, 0.2)})`,
      }}
    >
      <div className="flex flex-1 flex-col gap-2 p-5">
        <h3 className="font-editorial text-xl font-semibold leading-snug group-hover:opacity-90">
          {mood.name}
        </h3>
        <p className="font-body text-sm leading-relaxed opacity-90">
          {mood.description}
        </p>
        <div className="mt-auto pt-3">
          <span className="inline-flex items-center rounded-full bg-white/20 px-3 py-1 text-xs font-medium backdrop-blur-sm">
            {mood.pairingCount} {mood.pairingCount === 1 ? "pairing" : "pairings"}
          </span>
        </div>
      </div>
    </Link>
  )
}

/**
 * Darken a hex colour by a given factor (0–1).
 */
function darkenColour(hex: string, factor: number): string {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)

  const dr = Math.round(r * (1 - factor))
  const dg = Math.round(g * (1 - factor))
  const db = Math.round(b * (1 - factor))

  return `#${dr.toString(16).padStart(2, "0")}${dg.toString(16).padStart(2, "0")}${db.toString(16).padStart(2, "0")}`
}
