import { db } from "@/lib/db"
import { vinyl_records } from "@/lib/db/schema/products"
import { ProductCard } from "@/components/shared/ProductCard"
import type { Metadata } from "next"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "Vinyl Collection | Brew & Bass",
  description:
    "Browse our curated selection of vinyl records across jazz, rock, folk, and more.",
}

export default async function VinylCataloguePage() {
  const products = await db
    .select()
    .from(vinyl_records)
    .orderBy(vinyl_records.title)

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

        {products.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <p className="text-lg text-muted-foreground">
              No vinyl records available at the moment.
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Check back soon for our latest selection.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={{ ...product, name: product.title }}
                type="vinyl"
                attributes={`${product.artist} · ${product.genre}`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
