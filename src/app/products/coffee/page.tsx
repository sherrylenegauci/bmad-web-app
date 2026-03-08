import { db } from "@/lib/db"
import { coffee_products } from "@/lib/db/schema/products"
import { ProductCard } from "@/components/shared/ProductCard"
import type { Metadata } from "next"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "Coffee Collection | Brew & Bass",
  description:
    "Browse our curated selection of specialty coffees from around the world.",
}

export default async function CoffeeCataloguePage() {
  const products = await db
    .select()
    .from(coffee_products)
    .orderBy(coffee_products.name)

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

        {products.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <p className="text-lg text-muted-foreground">
              No coffees available at the moment.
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
                product={product}
                type="coffee"
                attributes={`${product.origin} · ${product.roast_profile}`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
