import { Skeleton } from "@/components/ui/skeleton"
import { PairingCardSkeleton } from "@/components/shared/PairingCardSkeleton"

export default function MoodDetailLoading() {
  return (
    <div className="min-h-screen bg-background">
      <Skeleton className="h-32 w-full rounded-none sm:h-40" />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Skeleton className="mb-6 h-5 w-32" />
        <Skeleton className="h-10 w-72" />
        <Skeleton className="mt-3 h-6 w-full max-w-lg" />

        {/* MoodTabBar skeleton */}
        <div className="mt-6 flex gap-1">
          {[0, 1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-9 w-28 rounded-full" />
          ))}
        </div>

        {/* Pairing card skeletons */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <PairingCardSkeleton key={i} />
          ))}
        </div>
      </div>
    </div>
  )
}
