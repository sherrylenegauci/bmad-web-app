"use client"

import { useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { showToast } from "@/stores/toast-store"

export function AccountDeletedToast() {
  const searchParams = useSearchParams()

  useEffect(() => {
    if (searchParams.get("deleted") === "1") {
      showToast("Your account has been permanently deleted.", "success")
      window.history.replaceState({}, "", "/")
    }
  }, [searchParams])

  return null
}
