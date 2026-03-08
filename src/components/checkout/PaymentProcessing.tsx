"use client"

import { Spinner } from "@/components/ui/spinner"

export function PaymentProcessing() {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm"
      role="alertdialog"
      aria-modal="true"
      aria-label="Payment processing"
    >
      <div className="flex flex-col items-center gap-4 rounded-lg bg-card p-8 shadow-lg">
        <Spinner className="h-8 w-8" />
        <p className="text-lg font-medium">Processing your order...</p>
        <p className="text-sm text-muted-foreground">
          Please do not close this page.
        </p>
      </div>
    </div>
  )
}
