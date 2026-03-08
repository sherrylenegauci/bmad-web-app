"use client";

import { useState, useEffect, useRef, useCallback } from "react";

const POLL_INTERVAL_MS = 30_000;

interface UseStockPollingOptions {
  type: "coffee" | "vinyl";
  slug: string;
  initialStockLevel?: number;
}

interface UseStockPollingResult {
  stockLevel: number | null;
  isLoading: boolean;
  error: string | null;
}

export function useStockPolling({
  type,
  slug,
  initialStockLevel,
}: UseStockPollingOptions): UseStockPollingResult {
  const [stockLevel, setStockLevel] = useState<number | null>(
    initialStockLevel ?? null
  );
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const isMountedRef = useRef(true);
  const hasInitialValue = useRef(initialStockLevel !== undefined);

  const fetchStock = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/stock/${type}/${slug}`);
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const json = await res.json();
      if (json.success && isMountedRef.current) {
        setStockLevel(json.data.stock_level);
      }
    } catch (err) {
      if (isMountedRef.current) {
        setError(
          err instanceof Error ? err.message : "Failed to fetch stock"
        );
      }
    } finally {
      if (isMountedRef.current) {
        setIsLoading(false);
      }
    }
  }, [type, slug]);

  useEffect(() => {
    isMountedRef.current = true;

    // Skip immediate fetch if server already provided a fresh value
    if (!hasInitialValue.current) {
      fetchStock();
    }

    function startPolling() {
      if (intervalRef.current) return;
      intervalRef.current = setInterval(fetchStock, POLL_INTERVAL_MS);
    }

    function stopPolling() {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    function handleVisibilityChange() {
      if (document.hidden) {
        stopPolling();
      } else {
        fetchStock();
        startPolling();
      }
    }

    startPolling();
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      isMountedRef.current = false;
      stopPolling();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [fetchStock]);

  return { stockLevel, isLoading, error };
}
