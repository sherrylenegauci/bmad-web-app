import { formatPenceToPounds } from "@/lib/utils/currency"
import { cn } from "@/lib/utils"

interface PriceDisplayProps {
  pence: number
  className?: string
}

export function PriceDisplay({ pence, className }: PriceDisplayProps) {
  return (
    <span className={cn("font-semibold", className)}>
      {formatPenceToPounds(pence)}
    </span>
  )
}
