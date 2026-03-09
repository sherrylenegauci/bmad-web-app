"use client"

import { useState, useSyncExternalStore } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const CONSENT_KEY = "cookie-consent"

function getConsentSnapshot() {
  return localStorage.getItem(CONSENT_KEY)
}

function getConsentServerSnapshot() {
  return "pending"
}

function subscribeToConsent(callback: () => void) {
  window.addEventListener("storage", callback)
  return () => window.removeEventListener("storage", callback)
}

export function CookieConsent() {
  const consent = useSyncExternalStore(subscribeToConsent, getConsentSnapshot, getConsentServerSnapshot)
  const [dismissed, setDismissed] = useState(false)

  function handleAccept() {
    localStorage.setItem(CONSENT_KEY, "accepted")
    setDismissed(true)
  }

  function handleReject() {
    localStorage.setItem(CONSENT_KEY, "rejected")
    setDismissed(true)
  }

  if (consent || dismissed) return null

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      className="fixed inset-x-0 bottom-0 z-50 border-t bg-background p-4 shadow-lg sm:p-6"
    >
      <div className="mx-auto flex max-w-4xl flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium">We use cookies</p>
          <p className="mt-1 text-sm text-muted-foreground">
            We use essential cookies to make the site work. We&apos;d also like to set optional
            analytics cookies to help us improve it.{" "}
            <Link href="/privacy" className="underline hover:text-foreground">
              Read our privacy policy
            </Link>
            .
          </p>
        </div>
        <div className="flex shrink-0 gap-3">
          <Button variant="outline" size="sm" onClick={handleReject}>
            Reject All
          </Button>
          <Button size="sm" onClick={handleAccept}>
            Accept All
          </Button>
        </div>
      </div>
    </div>
  )
}
