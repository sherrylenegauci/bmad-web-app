"use client"

import { useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { deleteAccount } from "@/app/actions/account"

export function DeleteAccountSection() {
  const [showConfirm, setShowConfirm] = useState(false)
  const [confirmation, setConfirmation] = useState("")
  const [error, setError] = useState("")
  const [isPending, startTransition] = useTransition()
  const router = useRouter()

  function handleDelete() {
    setError("")
    startTransition(async () => {
      const result = await deleteAccount(confirmation)
      if (result.success) {
        router.push("/?deleted=1")
      } else {
        setError(result.error.message)
      }
    })
  }

  return (
    <section className="mt-10 rounded-lg border border-destructive/30 p-6">
      <h2 className="text-lg font-semibold text-destructive">Delete Account</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        Permanently delete your account and all associated data, including order history,
        subscriptions, and session records. This action cannot be undone.
      </p>

      {!showConfirm ? (
        <Button
          variant="destructive"
          size="sm"
          className="mt-4"
          onClick={() => setShowConfirm(true)}
        >
          Delete Account
        </Button>
      ) : (
        <div className="mt-4 space-y-3">
          <div role="alert" className="rounded-md bg-destructive/10 p-3">
            <p className="text-sm font-medium text-destructive">
              This will permanently delete all your data. Type <strong>DELETE</strong> below to confirm.
            </p>
          </div>
          <input
            type="text"
            value={confirmation}
            onChange={(e) => setConfirmation(e.target.value)}
            placeholder='Type "DELETE" to confirm'
            aria-label="Confirmation input"
            className="w-full rounded-md border px-3 py-2 text-sm"
            disabled={isPending}
          />
          {error && (
            <p role="alert" className="text-sm text-destructive">{error}</p>
          )}
          <div className="flex gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setShowConfirm(false)
                setConfirmation("")
                setError("")
              }}
              disabled={isPending}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              size="sm"
              onClick={handleDelete}
              disabled={isPending || confirmation !== "DELETE"}
            >
              {isPending ? "Deleting..." : "Permanently Delete"}
            </Button>
          </div>
        </div>
      )}
    </section>
  )
}
