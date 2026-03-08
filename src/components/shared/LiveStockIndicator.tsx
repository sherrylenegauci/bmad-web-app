"use client";

import { useStockPolling } from "@/hooks/useStockPolling";
import { StockIndicator } from "@/components/shared/StockIndicator";

interface LiveStockIndicatorProps {
  initialStockLevel: number;
  type: "coffee" | "vinyl";
  slug: string;
  className?: string;
}

export function LiveStockIndicator({
  initialStockLevel,
  type,
  slug,
  className,
}: LiveStockIndicatorProps) {
  const { stockLevel } = useStockPolling({
    type,
    slug,
    initialStockLevel,
  });

  return (
    <StockIndicator
      stockLevel={stockLevel ?? initialStockLevel}
      className={className}
    />
  );
}
