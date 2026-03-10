import Link from "next/link"
import Image from "next/image"
import { BLUR_DATA_URL } from "@/lib/constants"
import { cn } from "@/lib/utils"
import { PriceDisplay } from "@/components/shared/PriceDisplay"
import { AddPairingToCartButton } from "@/components/shared/AddPairingToCartButton"

interface PairingCardProps {
  pairing: {
    id: string
    description: string
    coffee: {
      id: string
      name: string
      slug: string
      origin: string
      price: number
      stockLevel: number
      imageUrl: string | null
    }
    vinyl: {
      id: string
      title: string
      slug: string
      artist: string
      price: number
      stockLevel: number
      imageUrl: string | null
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
    <div
      className={cn(
        "flex flex-col overflow-hidden rounded-xl bg-card text-card-foreground ring-1 ring-foreground/10",
        className
      )}
      style={{ borderLeft: `4px solid ${moodColour}` }}
    >
      <Link
        href={`/moods/${moodSlug}/pairings/${pairing.id}`}
        aria-label={`${pairing.coffee.name} paired with ${pairing.vinyl.title}`}
        className="group"
      >
        {/* Two-column product previews */}
        <div className="grid grid-cols-2">
          {/* Coffee side */}
          {pairing.coffee.imageUrl ? (
            <div className="relative aspect-[4/3]">
              <Image
                src={pairing.coffee.imageUrl}
                alt={`${pairing.coffee.name} coffee`}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 20vw"
                placeholder="blur"
                blurDataURL={BLUR_DATA_URL}
              />
            </div>
          ) : (
            <div
              className="aspect-[4/3]"
              style={{
                background: `linear-gradient(135deg, ${moodColour}33, ${moodColour}66)`,
              }}
              role="img"
              aria-label={`${pairing.coffee.name} coffee`}
            />
          )}
          {/* Vinyl side */}
          {pairing.vinyl.imageUrl ? (
            <div className="relative aspect-[4/3]">
              <Image
                src={pairing.vinyl.imageUrl}
                alt={`${pairing.vinyl.title} vinyl record`}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 20vw"
                placeholder="blur"
                blurDataURL={BLUR_DATA_URL}
              />
            </div>
          ) : (
            <div
              className="aspect-[4/3]"
              style={{
                background: `linear-gradient(225deg, ${moodColour}33, ${moodColour}66)`,
              }}
              role="img"
              aria-label={`${pairing.vinyl.title} vinyl record`}
            />
          )}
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

      {/* Add pairing to cart */}
      <div className="px-4 pb-4">
        <AddPairingToCartButton
          coffee={{
            productId: pairing.coffee.id,
            productType: "coffee",
            productName: pairing.coffee.name,
            unitPrice: pairing.coffee.price,
            slug: pairing.coffee.slug,
            stockLevel: pairing.coffee.stockLevel,
          }}
          vinyl={{
            productId: pairing.vinyl.id,
            productType: "vinyl",
            productName: pairing.vinyl.title,
            unitPrice: pairing.vinyl.price,
            slug: pairing.vinyl.slug,
            stockLevel: pairing.vinyl.stockLevel,
          }}
        />
      </div>
    </div>
  )
}
