import { Skeleton } from "@/components/ui/skeleton"

export default function PairingDetailLoading() {
  return (
    <div className="min-h-screen bg-background">
      <Skeleton className="h-24 w-full rounded-none sm:h-32" />

      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <Skeleton className="mb-6 h-5 w-40" />
        <Skeleton className="h-8 w-full max-w-2xl" />
        <Skeleton className="mt-2 h-8 w-3/4" />

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {[0, 1].map((i) => (
            <div
              key={i}
              className="overflow-hidden rounded-xl bg-card ring-1 ring-foreground/10"
            >
              <Skeleton className="aspect-[4/3] rounded-none" />
              <div className="flex flex-col gap-2 p-5">
                <Skeleton className="h-3 w-14" />
                <Skeleton className="h-5 w-40" />
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-4 w-48" />
                <div className="mt-2 flex items-center justify-between">
                  <Skeleton className="h-5 w-16" />
                  <Skeleton className="h-5 w-20" />
                </div>
                <Skeleton className="mt-3 h-4 w-28" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
