"use client"

import { useRouter } from "next/navigation"

interface EmptyFilterStateProps {
  basePath: string
}

export function EmptyFilterState({ basePath }: EmptyFilterStateProps) {
  const router = useRouter()

  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <p className="text-lg text-muted-foreground">
        No products match your filters
      </p>
      <button
        onClick={() => router.push(basePath)}
        className="mt-4 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
      >
        Clear all filters
      </button>
    </div>
  )
}
