import Link from "next/link"
import Image from "next/image"
import { cn } from "@/lib/utils"
import { PriceDisplay } from "@/components/shared/PriceDisplay"
import { StockIndicator } from "@/components/shared/StockIndicator"
import { BLUR_DATA_URL } from "@/lib/constants"

interface ProductCardProps {
  product: {
    name: string
    slug: string
    price: number
    stock_level: number
    image_url: string | null
  }
  type: "coffee" | "vinyl"
  attributes: string
  className?: string
}

export function ProductCard({ product, type, attributes, className }: ProductCardProps) {
  const href = `/products/${type}/${product.slug}`
  const altText = `${product.name}${type === "coffee" ? " coffee" : " vinyl record"}`

  return (
    <Link
      href={href}
      className={cn(
        "group flex flex-col overflow-hidden rounded-xl bg-card text-card-foreground ring-1 ring-foreground/10 transition-all duration-200 hover:scale-[1.02] hover:shadow-[var(--shadow-elevated)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        className
      )}
    >
      {product.image_url ? (
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={product.image_url}
            alt={altText}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform group-hover:scale-105"
            loading="lazy"
            placeholder="blur"
            blurDataURL={BLUR_DATA_URL}
          />
        </div>
      ) : (
        <div
          className="aspect-[4/3] bg-gradient-to-br from-[var(--color-brand-accent-light)] to-[var(--color-brand-accent)]"
          role="img"
          aria-label={altText}
        />
      )}

      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <h3 className="text-base font-semibold leading-snug group-hover:text-[var(--color-brand-accent)]">
          {product.name}
        </h3>
        <p className="text-sm text-muted-foreground">{attributes}</p>
        <div className="mt-auto flex items-center justify-between pt-2">
          <PriceDisplay pence={product.price} className="text-base" />
          <StockIndicator stockLevel={product.stock_level} />
        </div>
      </div>
    </Link>
  )
}
