import { cache } from "react"
import { db } from "@/lib/db"
import { vinyl_records } from "@/lib/db/schema/products"
import { eq } from "drizzle-orm"
import { notFound } from "next/navigation"
import Image from "next/image"
import { PriceDisplay } from "@/components/shared/PriceDisplay"
import { Breadcrumbs } from "@/components/shared/Breadcrumbs"
import { BreadcrumbJsonLd } from "@/components/shared/BreadcrumbJsonLd"
import { LiveStockIndicator } from "@/components/shared/LiveStockIndicator"
import { CartButton } from "@/components/shared/CartButton"
import { PairingSuggestionsSection } from "@/components/shared/PairingSuggestionsSection"
import { BLUR_DATA_URL } from "@/lib/constants"
import type { Metadata } from "next"

export const dynamic = "force-dynamic"

const getVinylBySlug = cache(async (slug: string) => {
  const [product] = await db
    .select()
    .from(vinyl_records)
    .where(eq(vinyl_records.slug, slug))
  return product ?? null
})

interface VinylDetailPageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({
  params,
}: VinylDetailPageProps): Promise<Metadata> {
  const { slug } = await params
  const product = await getVinylBySlug(slug)

  if (!product) {
    return { title: "Vinyl Not Found" }
  }

  return {
    title: `${product.title} by ${product.artist} | Vinyl`,
    description: `${product.genre}. ${product.description.slice(0, 155)}`,
  }
}

export default async function VinylDetailPage({
  params,
}: VinylDetailPageProps) {
  const { slug } = await params
  const product = await getVinylBySlug(slug)

  if (!product) notFound()

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <Breadcrumbs items={[
          { label: "Home", href: "/" },
          { label: "Vinyl", href: "/products/vinyl" },
          { label: product.title },
        ]} />
        <BreadcrumbJsonLd items={[
          { label: "Home", href: "/" },
          { label: "Vinyl", href: "/products/vinyl" },
          { label: product.title },
        ]} />

        <div className="grid gap-8 md:grid-cols-2">
          {/* Product Image */}
          {product.image_url ? (
            <div className="relative aspect-square overflow-hidden rounded-xl">
              <Image
                src={product.image_url}
                alt={`${product.title} vinyl record by ${product.artist}`}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
                priority
                placeholder="blur"
                blurDataURL={BLUR_DATA_URL}
              />
            </div>
          ) : (
            <div
              className="aspect-square rounded-xl bg-gradient-to-br from-[var(--color-brand-accent-light)] to-[var(--color-brand-accent)]"
              role="img"
              aria-label={`${product.title} vinyl record by ${product.artist}`}
            />
          )}

          {/* Product Details */}
          <div className="flex flex-col">
            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              {product.title}
            </h1>

            <div className="mt-3 flex flex-wrap gap-2">
              <span className="inline-flex items-center rounded-full bg-secondary px-3 py-1 text-sm font-medium text-secondary-foreground">
                {product.artist}
              </span>
              <span className="inline-flex items-center rounded-full bg-secondary px-3 py-1 text-sm font-medium text-secondary-foreground">
                {product.genre}
              </span>
            </div>

            <p className="mt-4 text-muted-foreground leading-relaxed">
              {product.description}
            </p>

            <div className="mt-auto flex items-center justify-between border-t border-border pt-4">
              <PriceDisplay pence={product.price} className="text-2xl" />
              <LiveStockIndicator initialStockLevel={product.stock_level} type="vinyl" slug={product.slug} />
            </div>

            <div className="mt-4">
              <CartButton
                productId={product.id}
                productType="vinyl"
                productName={product.title}
                unitPrice={product.price}
                slug={product.slug}
                stockLevel={product.stock_level}
              />
            </div>
          </div>
        </div>

        <PairingSuggestionsSection productId={product.id} productType="vinyl" />
      </div>
    </div>
  )
}
