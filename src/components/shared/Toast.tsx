"use client"

import { useEffect, useRef } from "react"
import { X } from "lucide-react"
import { useToastStore } from "@/stores/toast-store"

export function Toast() {
  const message = useToastStore((s) => s.message)
  const onUndo = useToastStore((s) => s.onUndo)
  const dismissToast = useToastStore((s) => s.dismissToast)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    if (message) {
      if (timerRef.current) clearTimeout(timerRef.current)
      timerRef.current = setTimeout(() => {
        dismissToast()
      }, 4000)
    }
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [message, dismissToast])

  if (!message) return null

  const handleUndo = () => {
    if (onUndo) onUndo()
    dismissToast()
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 left-4 right-4 z-50 sm:bottom-auto sm:left-auto sm:right-4 sm:top-20"
    >
      <div className="flex items-center gap-3 rounded-lg border border-border bg-background px-4 py-3 shadow-lg">
        <p className="flex-1 text-sm font-medium">{message}</p>
        {onUndo && (
          <button
            onClick={handleUndo}
            className="min-h-[44px] min-w-[44px] rounded px-2 text-sm font-semibold text-foreground underline underline-offset-2 transition-colors hover:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground"
          >
            Undo
          </button>
        )}
        <button
          onClick={dismissToast}
          aria-label="Dismiss notification"
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}
