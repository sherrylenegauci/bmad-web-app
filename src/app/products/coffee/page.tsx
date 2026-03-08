import { db } from "@/lib/db"
import { coffee_products } from "@/lib/db/schema/products"
import { searchCoffee } from "@/lib/queries/products"
import { ProductCard } from "@/components/shared/ProductCard"
import { SearchBar } from "@/components/shared/SearchBar"
import { CoffeeFilters } from "@/components/products/CoffeeFilters"
import { Pagination } from "@/components/shared/Pagination"
import { EmptyFilterState } from "@/components/shared/EmptyFilterState"
import { asc } from "drizzle-orm"
import type { Metadata } from "next"
import { Suspense } from "react"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "Coffee Collection | Brew & Bass",
  description:
    "Browse our curated selection of specialty coffees from around the world.",
}

interface PageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

export default async function CoffeeCataloguePage({ searchParams }: PageProps) {
  const params = await searchParams

  // Parse search params
  const q = typeof params.q === "string" ? params.q : undefined
  const origin = params.origin
    ? Array.isArray(params.origin)
      ? params.origin
      : [params.origin]
    : undefined
  const roast_profile = params.roast_profile
    ? Array.isArray(params.roast_profile)
      ? params.roast_profile
      : [params.roast_profile]
    : undefined
  const parsedMinPrice = typeof params.minPrice === "string" ? parseFloat(params.minPrice) : NaN
  const minPrice = !isNaN(parsedMinPrice) && parsedMinPrice > 0 ? Math.round(parsedMinPrice * 100) : undefined
  const parsedMaxPrice = typeof params.maxPrice === "string" ? parseFloat(params.maxPrice) : NaN
  const maxPrice = !isNaN(parsedMaxPrice) && parsedMaxPrice > 0 ? Math.round(parsedMaxPrice * 100) : undefined
  const parsedPage = typeof params.page === "string" ? parseInt(params.page, 10) : NaN
  const page = !isNaN(parsedPage) ? Math.max(1, parsedPage) : 1

  const hasFilters = !!(q || origin || roast_profile || minPrice || maxPrice)

  // Fetch distinct values for filters
  const [distinctOrigins, distinctRoasts] = await Promise.all([
    db.selectDistinct({ origin: coffee_products.origin }).from(coffee_products).orderBy(asc(coffee_products.origin)),
    db.selectDistinct({ roast_profile: coffee_products.roast_profile }).from(coffee_products).orderBy(asc(coffee_products.roast_profile)),
  ])

  const availableOrigins = distinctOrigins.map((r) => r.origin)
  const availableRoastProfiles = distinctRoasts.map((r) => r.roast_profile)

  // Perform search
  const result = await searchCoffee({
    q,
    origin,
    roast_profile,
    minPrice,
    maxPrice,
    page,
  })

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="font-editorial text-3xl sm:text-4xl font-semibold tracking-tight">
            Coffee Collection
          </h1>
          <p className="mt-2 text-muted-foreground">
            Single-origin coffees sourced from the world&apos;s finest growing
            regions, roasted to bring out their unique character.
          </p>
        </div>

        <div className="mb-6">
          <Suspense fallback={null}>
            <SearchBar placeholder="Search coffees..." />
          </Suspense>
        </div>

        <div className="flex flex-col gap-8 lg:flex-row">
          <aside className="w-full shrink-0 lg:w-64">
            <Suspense fallback={null}>
              <CoffeeFilters
                availableOrigins={availableOrigins}
                availableRoastProfiles={availableRoastProfiles}
              />
            </Suspense>
          </aside>

          <div className="flex-1">
            {result.items.length === 0 ? (
              hasFilters ? (
                <Suspense fallback={null}>
                  <EmptyFilterState basePath="/products/coffee" />
                </Suspense>
              ) : (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <p className="text-lg text-muted-foreground">
                    No coffees available at the moment.
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Check back soon for our latest selection.
                  </p>
                </div>
              )
            ) : (
              <>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                  {result.items.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      type="coffee"
                      attributes={`${product.origin} · ${product.roast_profile}`}
                    />
                  ))}
                </div>

                <div className="mt-8">
                  <Suspense fallback={null}>
                    <Pagination
                      currentPage={result.page}
                      totalPages={result.totalPages}
                    />
                  </Suspense>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
