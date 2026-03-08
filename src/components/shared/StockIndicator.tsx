import { Check, AlertTriangle, XCircle } from "lucide-react"
import { cn } from "@/lib/utils"

interface StockIndicatorProps {
  stockLevel: number
  className?: string
}

export function StockIndicator({ stockLevel, className }: StockIndicatorProps) {
  if (stockLevel === 0) {
    return (
      <span className={cn("inline-flex items-center gap-1 text-sm font-medium text-red-700 dark:text-red-400", className)}>
        <XCircle className="h-4 w-4" aria-hidden="true" />
        Out of Stock
      </span>
    )
  }

  if (stockLevel <= 5) {
    return (
      <span className={cn("inline-flex items-center gap-1 text-sm font-medium text-amber-700 dark:text-amber-400", className)}>
        <AlertTriangle className="h-4 w-4" aria-hidden="true" />
        Only {stockLevel} left
      </span>
    )
  }

  return (
    <span className={cn("inline-flex items-center gap-1 text-sm font-medium text-green-700 dark:text-green-400", className)}>
      <Check className="h-4 w-4" aria-hidden="true" />
      In Stock
    </span>
  )
}
