"use client"

import { useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { useToastStore } from "@/stores/toast-store"

export function AccountDeletedToast() {
  const searchParams = useSearchParams()
  const showToast = useToastStore((s) => s.showToast)

  useEffect(() => {
    if (searchParams.get("deleted") === "1") {
      showToast("Your account has been permanently deleted.")
      window.history.replaceState({}, "", "/")
    }
  }, [searchParams, showToast])

  return null
}
