import { cache } from "react"
import { db } from "@/lib/db"
import { coffee_products } from "@/lib/db/schema/products"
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

const getCoffeeBySlug = cache(async (slug: string) => {
  const [product] = await db
    .select()
    .from(coffee_products)
    .where(eq(coffee_products.slug, slug))
  return product ?? null
})

interface CoffeeDetailPageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({
  params,
}: CoffeeDetailPageProps): Promise<Metadata> {
  const { slug } = await params
  const product = await getCoffeeBySlug(slug)

  if (!product) {
    return { title: "Coffee Not Found" }
  }

  return {
    title: `${product.name} | Coffee`,
    description: `${product.origin} ${product.roast_profile} roast. ${product.tasting_notes}.`,
  }
}

export default async function CoffeeDetailPage({
  params,
}: CoffeeDetailPageProps) {
  const { slug } = await params
  const product = await getCoffeeBySlug(slug)

  if (!product) notFound()

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <Breadcrumbs items={[
          { label: "Home", href: "/" },
          { label: "Coffee", href: "/products/coffee" },
          { label: product.name },
        ]} />
        <BreadcrumbJsonLd items={[
          { label: "Home", href: "/" },
          { label: "Coffee", href: "/products/coffee" },
          { label: product.name },
        ]} />

        <div className="grid gap-8 md:grid-cols-2">
          {/* Product Image */}
          {product.image_url ? (
            <div className="relative aspect-square overflow-hidden rounded-xl">
              <Image
                src={product.image_url}
                alt={`${product.name} coffee`}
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
              aria-label={`${product.name} coffee`}
            />
          )}

          {/* Product Details */}
          <div className="flex flex-col">
            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              {product.name}
            </h1>

            <div className="mt-3 flex flex-wrap gap-2">
              <span className="inline-flex items-center rounded-full bg-secondary px-3 py-1 text-sm font-medium text-secondary-foreground">
                {product.origin}
              </span>
              <span className="inline-flex items-center rounded-full bg-secondary px-3 py-1 text-sm font-medium text-secondary-foreground">
                {product.roast_profile} Roast
              </span>
            </div>

            <p className="mt-4 text-muted-foreground leading-relaxed">
              {product.description}
            </p>

            <div className="mt-4">
              <h2 className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
                Tasting Notes
              </h2>
              <p className="mt-1">{product.tasting_notes}</p>
            </div>

            <div className="mt-auto flex items-center justify-between border-t border-border pt-4 mt-6">
              <PriceDisplay pence={product.price} className="text-2xl" />
              <LiveStockIndicator initialStockLevel={product.stock_level} type="coffee" slug={product.slug} />
            </div>

            <div className="mt-4">
              <CartButton
                productId={product.id}
                productType="coffee"
                productName={product.name}
                unitPrice={product.price}
                slug={product.slug}
                stockLevel={product.stock_level}
              />
            </div>
          </div>
        </div>

        <PairingSuggestionsSection productId={product.id} productType="coffee" />
      </div>
    </div>
  )
}
