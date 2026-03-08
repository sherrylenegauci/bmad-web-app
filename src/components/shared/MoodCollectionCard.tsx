import Link from "next/link"
import { cn, darkenColour, contrastTextColour } from "@/lib/utils"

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
  const textColour = contrastTextColour(mood.colour)
  const isLightText = textColour === "#ffffff"

  return (
    <Link
      href={`/moods/${mood.slug}`}
      aria-label={`${mood.name} — ${mood.pairingCount} ${mood.pairingCount === 1 ? "pairing" : "pairings"}`}
      className={cn(
        "group flex flex-col overflow-hidden rounded-xl transition-shadow hover:shadow-[var(--shadow-elevated)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        className
      )}
      style={{
        background: `linear-gradient(135deg, ${mood.colour}, ${darkenColour(mood.colour, 0.2)})`,
        color: textColour,
      }}
    >
      <div className="flex flex-1 flex-col gap-2 p-5">
        <h3 className="font-editorial text-xl font-semibold leading-snug group-hover:opacity-90">
          {mood.name}
        </h3>
        <p
          className="font-body text-sm leading-relaxed"
          style={{ opacity: isLightText ? 0.9 : 0.8 }}
        >
          {mood.description}
        </p>
        <div className="mt-auto pt-3">
          <span
            className="inline-flex items-center rounded-full px-3 py-1 text-xs font-medium backdrop-blur-sm"
            style={{
              backgroundColor: isLightText ? "rgba(255,255,255,0.2)" : "rgba(0,0,0,0.1)",
            }}
          >
            {mood.pairingCount} {mood.pairingCount === 1 ? "pairing" : "pairings"}
          </span>
        </div>
      </div>
    </Link>
  )
}
