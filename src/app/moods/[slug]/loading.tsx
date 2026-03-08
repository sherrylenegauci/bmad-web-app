import { Skeleton } from "@/components/ui/skeleton"

export default function MoodDetailLoading() {
  return (
    <div className="min-h-screen bg-background">
      <Skeleton className="h-32 w-full rounded-none sm:h-40" />

      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <Skeleton className="mb-6 h-5 w-32" />
        <Skeleton className="h-10 w-72" />
        <Skeleton className="mt-3 h-6 w-full max-w-lg" />

        <div className="mt-10 rounded-xl border border-border bg-card p-8">
          <Skeleton className="mx-auto h-5 w-40" />
        </div>
      </div>
    </div>
  )
}
