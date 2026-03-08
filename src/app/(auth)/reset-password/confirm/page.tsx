"use client"

import { useState, useRef } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useRouter, useSearchParams } from "next/navigation"
import Link from "next/link"
import { z } from "zod"
import { resetPassword } from "@/app/actions/auth"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Spinner } from "@/components/ui/spinner"

const newPasswordSchema = z.object({
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(128)
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter")
    .regex(/[0-9]/, "Password must contain at least one number"),
})

type NewPasswordInput = z.infer<typeof newPasswordSchema>

export default function ResetPasswordConfirmPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const token = searchParams.get("token")

  const [serverError, setServerError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isTokenError, setIsTokenError] = useState(!token)
  const passwordRef = useRef<HTMLInputElement>(null)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<NewPasswordInput>({
    resolver: zodResolver(newPasswordSchema),
    mode: "onBlur",
  })

  const fieldRefs: Record<string, React.RefObject<HTMLInputElement | null>> = {
    password: passwordRef,
  }

  const onSubmit = async (data: NewPasswordInput) => {
    if (!token) return

    setServerError(null)
    setIsSubmitting(true)

    try {
      const result = await resetPassword({ token, password: data.password })
      if (result.success) {
        router.push("/login?reset=success")
      } else {
        if (result.error.code === "INVALID_TOKEN" || result.error.code === "EXPIRED_TOKEN") {
          setIsTokenError(true)
          setServerError(result.error.message)
        } else {
          setServerError(result.error.message)
        }
      }
    } catch {
      setServerError("Something went wrong. Please try again.")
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

  const { ref: passwordFormRef, ...passwordRest } = register("password")

  if (isTokenError) {
    return (
      <Card className="w-full max-w-[400px] shadow-[var(--shadow-elevated)]">
        <CardHeader className="space-y-1.5">
          <CardTitle className="text-2xl tracking-tight">Invalid reset link</CardTitle>
          <CardDescription className="font-body text-sm">
            {serverError || "This reset link is invalid or has expired."}
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          <Link href="/reset-password">
            <Button variant="default" size="lg" className="w-full">
              Request a new reset link
            </Button>
          </Link>
          <p className="text-center font-body text-sm text-muted-foreground">
            <Link href="/login" className="font-medium text-primary underline-offset-4 hover:underline">
              Back to sign in
            </Link>
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="w-full max-w-[400px] shadow-[var(--shadow-elevated)]">
      <CardHeader className="space-y-1.5">
        <CardTitle className="text-2xl tracking-tight">Set new password</CardTitle>
        <CardDescription className="font-body text-sm">Enter your new password below</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit, onError)} noValidate className="flex flex-col gap-4">
          {serverError && (
            <div role="alert" className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">
              {serverError}
            </div>
          )}

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="password">New password</Label>
            <Input
              id="password"
              type="password"
              autoComplete="new-password"
              aria-describedby={errors.password ? "password-error" : undefined}
              aria-invalid={!!errors.password}
              ref={(e) => {
                passwordFormRef(e)
                ;(passwordRef as React.MutableRefObject<HTMLInputElement | null>).current = e
              }}
              {...passwordRest}
            />
            {errors.password && (
              <p id="password-error" className="text-sm text-destructive" role="alert">
                {errors.password.message}
              </p>
            )}
          </div>

          <Button type="submit" disabled={isSubmitting} size="lg" className="mt-2">
            {isSubmitting ? (
              <>
                <Spinner className="mr-2 h-4 w-4" />
                Resetting password...
              </>
            ) : (
              "Reset password"
            )}
          </Button>

          <p className="text-center font-body text-sm text-muted-foreground">
            <Link href="/login" className="font-medium text-primary underline-offset-4 hover:underline">
              Back to sign in
            </Link>
          </p>
        </form>
      </CardContent>
    </Card>
  )
}
