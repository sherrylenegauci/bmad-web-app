import { db } from "@/lib/db"
import { vinyl_records } from "@/lib/db/schema/products"
import { searchVinyl } from "@/lib/queries/products"
import { ProductCard } from "@/components/shared/ProductCard"
import { SearchBar } from "@/components/shared/SearchBar"
import { VinylFilters } from "@/components/products/VinylFilters"
import { Pagination } from "@/components/shared/Pagination"
import { EmptyFilterState } from "@/components/shared/EmptyFilterState"
import { asc } from "drizzle-orm"
import type { Metadata } from "next"
import { Suspense } from "react"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "Vinyl Collection | Brew & Bass",
  description:
    "Browse our curated selection of vinyl records across jazz, rock, folk, and more.",
}

interface PageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

export default async function VinylCataloguePage({ searchParams }: PageProps) {
  const params = await searchParams

  // Parse search params
  const q = typeof params.q === "string" ? params.q : undefined
  const genre = params.genre
    ? Array.isArray(params.genre)
      ? params.genre
      : [params.genre]
    : undefined
  const artist = params.artist
    ? Array.isArray(params.artist)
      ? params.artist
      : [params.artist]
    : undefined
  const minPrice =
    typeof params.minPrice === "string" && params.minPrice
      ? Math.round(parseFloat(params.minPrice) * 100)
      : undefined
  const maxPrice =
    typeof params.maxPrice === "string" && params.maxPrice
      ? Math.round(parseFloat(params.maxPrice) * 100)
      : undefined
  const page =
    typeof params.page === "string" ? Math.max(1, parseInt(params.page, 10)) : 1

  const hasFilters = !!(q || genre || artist || minPrice || maxPrice)

  // Fetch distinct values for filters
  const allProducts = await db
    .select({
      genre: vinyl_records.genre,
      artist: vinyl_records.artist,
    })
    .from(vinyl_records)
    .orderBy(asc(vinyl_records.genre))

  const availableGenres = [...new Set(allProducts.map((p) => p.genre))].sort()
  const availableArtists = [...new Set(allProducts.map((p) => p.artist))].sort()

  // Perform search
  const result = await searchVinyl({
    q,
    genre,
    artist,
    minPrice,
    maxPrice,
    page,
  })

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="font-editorial text-3xl sm:text-4xl font-semibold tracking-tight">
            Vinyl Collection
          </h1>
          <p className="mt-2 text-muted-foreground">
            Hand-picked records spanning jazz, rock, folk, electronic, and
            beyond — each one chosen to pair perfectly with coffee.
          </p>
        </div>

        <div className="mb-6">
          <Suspense fallback={null}>
            <SearchBar placeholder="Search vinyl records..." />
          </Suspense>
        </div>

        <div className="flex flex-col gap-8 lg:flex-row">
          <aside className="w-full shrink-0 lg:w-64">
            <Suspense fallback={null}>
              <VinylFilters
                availableGenres={availableGenres}
                availableArtists={availableArtists}
              />
            </Suspense>
          </aside>

          <div className="flex-1">
            {result.items.length === 0 ? (
              hasFilters ? (
                <Suspense fallback={null}>
                  <EmptyFilterState basePath="/products/vinyl" />
                </Suspense>
              ) : (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <p className="text-lg text-muted-foreground">
                    No vinyl records available at the moment.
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
                      product={{ ...product, name: product.title }}
                      type="vinyl"
                      attributes={`${product.artist} · ${product.genre}`}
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
