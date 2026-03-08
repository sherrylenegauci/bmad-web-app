import Link from "next/link"
import { PriceDisplay } from "@/components/shared/PriceDisplay"

export interface PairingSuggestionCardProps {
  productType: "coffee" | "vinyl"
  name: string
  slug: string
  attribute: string
  price: number
  moodName: string
  moodColour: string
}

export function PairingSuggestionCard({
  productType,
  name,
  slug,
  attribute,
  price,
  moodName,
  moodColour,
}: PairingSuggestionCardProps) {
  const href = `/products/${productType}/${slug}`
  const label = `View ${name}${productType === "coffee" ? " coffee" : ` by ${attribute}`}`

  return (
    <Link
      href={href}
      aria-label={label}
      className="group flex items-center gap-3 rounded-lg bg-card p-3 ring-1 ring-foreground/10 transition-shadow hover:shadow-[var(--shadow-elevated)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      <div
        className="h-14 w-14 shrink-0 rounded-md bg-gradient-to-br from-[var(--color-brand-accent-light)] to-[var(--color-brand-accent)]"
        role="img"
        aria-hidden="true"
      />

      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="truncate text-sm font-semibold leading-snug group-hover:text-[var(--color-brand-accent)]">
          {name}
        </span>
        <span className="truncate text-xs text-muted-foreground">
          {attribute}
        </span>
        <div className="flex items-center gap-2">
          <PriceDisplay pence={price} className="text-sm" />
          <span
            className="inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium leading-tight text-white"
            style={{ backgroundColor: moodColour }}
          >
            {moodName}
          </span>
        </div>
      </div>
    </Link>
  )
}
