import Link from "next/link"
import { cn } from "@/lib/utils"
import { PriceDisplay } from "@/components/shared/PriceDisplay"

interface PairingCardProps {
  pairing: {
    id: string
    description: string
    coffee: {
      name: string
      slug: string
      origin: string
      price: number
    }
    vinyl: {
      title: string
      slug: string
      artist: string
      price: number
    }
  }
  moodSlug: string
  moodColour: string
  className?: string
}

export function PairingCard({ pairing, moodSlug, moodColour, className }: PairingCardProps) {
  const snippet =
    pairing.description.length > 100
      ? pairing.description.slice(0, 100).trimEnd() + "..."
      : pairing.description

  return (
    <Link
      href={`/moods/${moodSlug}/pairings/${pairing.id}`}
      aria-label={`${pairing.coffee.name} paired with ${pairing.vinyl.title}`}
      className={cn(
        "group flex flex-col overflow-hidden rounded-xl bg-card text-card-foreground ring-1 ring-foreground/10 transition-shadow hover:shadow-[var(--shadow-elevated)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        className
      )}
      style={{ borderLeft: `4px solid ${moodColour}` }}
    >
      {/* Two-column product previews */}
      <div className="grid grid-cols-2">
        {/* Coffee side */}
        <div
          className="aspect-[4/3]"
          style={{
            background: `linear-gradient(135deg, ${moodColour}33, ${moodColour}66)`,
          }}
          role="img"
          aria-label={`${pairing.coffee.name} coffee`}
        />
        {/* Vinyl side */}
        <div
          className="aspect-[4/3]"
          style={{
            background: `linear-gradient(225deg, ${moodColour}33, ${moodColour}66)`,
          }}
          role="img"
          aria-label={`${pairing.vinyl.title} vinyl record`}
        />
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4">
        {/* Coffee info */}
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-sm font-semibold leading-snug group-hover:text-[var(--color-brand-accent)]">
              {pairing.coffee.name}
            </p>
            <p className="text-xs text-muted-foreground">{pairing.coffee.origin}</p>
          </div>
          <PriceDisplay pence={pairing.coffee.price} className="text-sm" />
        </div>

        {/* Vinyl info */}
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-sm font-semibold leading-snug group-hover:text-[var(--color-brand-accent)]">
              {pairing.vinyl.title}
            </p>
            <p className="text-xs text-muted-foreground">{pairing.vinyl.artist}</p>
          </div>
          <PriceDisplay pence={pairing.vinyl.price} className="text-sm" />
        </div>

        {/* Description snippet */}
        <p className="mt-auto text-xs text-muted-foreground leading-relaxed line-clamp-2">
          {snippet}
        </p>
      </div>
    </Link>
  )
}
