import { Skeleton } from "@/components/ui/skeleton"

export function PairingCardSkeleton() {
  return (
    <div className="flex flex-col overflow-hidden rounded-xl bg-card ring-1 ring-foreground/10">
      <div className="grid grid-cols-2">
        <Skeleton className="aspect-[4/3] rounded-none" />
        <Skeleton className="aspect-[4/3] rounded-none" />
      </div>
      <div className="flex flex-col gap-3 p-4">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-3 w-20" />
          </div>
          <Skeleton className="h-4 w-14" />
        </div>
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <Skeleton className="h-4 w-28" />
            <Skeleton className="h-3 w-24" />
          </div>
          <Skeleton className="h-4 w-14" />
        </div>
        <Skeleton className="mt-2 h-3 w-full" />
      </div>
    </div>
  )
}
