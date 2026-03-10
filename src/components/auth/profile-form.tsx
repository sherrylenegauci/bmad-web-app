"use client"

import { useState, useRef } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useRouter } from "next/navigation"
import { updateProfileSchema, type UpdateProfileInput } from "@/lib/validators/auth"
import { updateProfile } from "@/app/actions/auth"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Spinner } from "@/components/ui/spinner"
import { showToast } from "@/stores/toast-store"

interface ProfileFormProps {
  user: { name: string; email: string }
}

export function ProfileForm({ user }: ProfileFormProps) {
  const router = useRouter()
  const [serverError, setServerError] = useState<string | null>(null)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const nameRef = useRef<HTMLInputElement>(null)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<UpdateProfileInput>({
    resolver: zodResolver(updateProfileSchema),
    mode: "onBlur",
    defaultValues: { name: user.name },
  })

  const fieldRefs: Record<string, React.RefObject<HTMLInputElement | null>> = {
    name: nameRef,
  }

  const onSubmit = async (data: UpdateProfileInput) => {
    setServerError(null)
    setSuccessMessage(null)
    setIsSubmitting(true)

    try {
      const result = await updateProfile(data)
      if (result.success) {
        setSuccessMessage("Profile updated successfully.")
        showToast("Profile updated", "success")
        router.refresh()
      } else {
        setServerError(result.error.message)
        showToast(result.error.message, "error")
      }
    } catch {
      setServerError("Something went wrong. Please try again.")
      showToast("Something went wrong. Please try again.", "error")
    } finally {
      setIsSubmitting(false)
    }
  }

  const onError = () => {
    const firstErrorField = Object.keys(errors)[0]
    if (firstErrorField && fieldRefs[firstErrorField]?.current) {
      fieldRefs[firstErrorField].current?.focus()
    }
  }

  const { ref: nameFormRef, ...nameRest } = register("name")

  return (
    <form onSubmit={handleSubmit(onSubmit, onError)} noValidate className="flex flex-col gap-5">
      {successMessage && (
        <div role="status" className="rounded-lg bg-[var(--color-success)]/10 p-3 font-body text-sm text-[var(--color-success)]">
          {successMessage}
        </div>
      )}

      {serverError && (
        <div role="alert" className="rounded-lg bg-destructive/10 p-3 font-body text-sm text-destructive">
          {serverError}
        </div>
      )}

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="name" className="font-body text-sm font-medium">Name</Label>
        <Input
          id="name"
          type="text"
          autoComplete="name"
          aria-describedby={errors.name ? "name-error" : undefined}
          aria-invalid={!!errors.name}
          ref={(e) => {
            nameFormRef(e)
            ;(nameRef as React.MutableRefObject<HTMLInputElement | null>).current = e
          }}
          {...nameRest}
        />
        {errors.name && (
          <p id="name-error" className="text-sm text-destructive" role="alert">
            {errors.name.message}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="email" className="font-body text-sm font-medium">Email</Label>
        <Input
          id="email"
          type="email"
          value={user.email}
          disabled
          className="bg-muted"
        />
        <p className="font-body text-xs text-muted-foreground">Email cannot be changed</p>
      </div>

      <Button type="submit" disabled={isSubmitting} size="lg" className="mt-2">
        {isSubmitting ? (
          <>
            <Spinner className="mr-2 h-4 w-4" />
            Saving...
          </>
        ) : (
          "Save changes"
        )}
      </Button>
    </form>
  )
}
