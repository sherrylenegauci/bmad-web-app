"use client"

import { useState, useRef } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import Link from "next/link"
import { resetPasswordRequestSchema, type ResetPasswordRequestInput } from "@/lib/validators/auth"
import { requestPasswordReset } from "@/app/actions/auth"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Spinner } from "@/components/ui/spinner"

export default function ResetPasswordPage() {
  const [serverError, setServerError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const emailRef = useRef<HTMLInputElement>(null)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetPasswordRequestInput>({
    resolver: zodResolver(resetPasswordRequestSchema),
    mode: "onBlur",
  })

  const fieldRefs: Record<string, React.RefObject<HTMLInputElement | null>> = {
    email: emailRef,
  }

  const onSubmit = async (data: ResetPasswordRequestInput) => {
    setServerError(null)
    setIsSubmitting(true)

    try {
      const result = await requestPasswordReset(data)
      if (result.success) {
        setIsSuccess(true)
      } else {
        setServerError(result.error.message)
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

  const { ref: emailFormRef, ...emailRest } = register("email")

  if (isSuccess) {
    return (
      <Card className="w-full max-w-[400px] shadow-[var(--shadow-elevated)]">
        <CardHeader className="space-y-1.5">
          <CardTitle className="text-2xl tracking-tight">Check your email</CardTitle>
          <CardDescription className="font-body text-sm">
            If an account with that email exists, we&apos;ve sent a reset link. The link will expire in 1 hour.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Link
            href="/login"
            className="inline-flex w-full justify-center font-body text-sm font-medium text-primary underline-offset-4 hover:underline"
          >
            Back to sign in
          </Link>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="w-full max-w-[400px] shadow-[var(--shadow-elevated)]">
      <CardHeader className="space-y-1.5">
        <CardTitle className="text-2xl tracking-tight">Reset your password</CardTitle>
        <CardDescription className="font-body text-sm">Enter your email and we&apos;ll send you a reset link</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit, onError)} noValidate className="flex flex-col gap-4">
          {serverError && (
            <div role="alert" className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">
              {serverError}
            </div>
          )}

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              autoComplete="email"
              aria-describedby={errors.email ? "email-error" : undefined}
              aria-invalid={!!errors.email}
              ref={(e) => {
                emailFormRef(e)
                ;(emailRef as React.MutableRefObject<HTMLInputElement | null>).current = e
              }}
              {...emailRest}
            />
            {errors.email && (
              <p id="email-error" className="text-sm text-destructive" role="alert">
                {errors.email.message}
              </p>
            )}
          </div>

          <Button type="submit" disabled={isSubmitting} size="lg" className="mt-2">
            {isSubmitting ? (
              <>
                <Spinner className="mr-2 h-4 w-4" />
                Sending reset link...
              </>
            ) : (
              "Send reset link"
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
