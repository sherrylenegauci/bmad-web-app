import { ProductCardSkeleton } from "@/components/shared/ProductCardSkeleton"

export default function CoffeeCatalogueLoading() {
  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <div className="h-9 w-64 animate-pulse rounded-md bg-muted" />
          <div className="mt-2 h-5 w-96 max-w-full animate-pulse rounded-md bg-muted" />
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <ProductCardSkeleton key={i} />
          ))}
        </div>
      </div>
    </div>
  )
}
