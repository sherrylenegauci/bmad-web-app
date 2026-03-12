"use client"

import { useState, useRef } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useRouter, useSearchParams } from "next/navigation"
import Link from "next/link"
import { loginSchema, type LoginInput } from "@/lib/validators/auth"
import { loginUser } from "@/app/actions/auth"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { PasswordInput } from "@/components/ui/password-input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Spinner } from "@/components/ui/spinner"

export default function LoginPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const resetSuccess = searchParams.get("reset") === "success"
  const [serverError, setServerError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const emailRef = useRef<HTMLInputElement>(null)
  const passwordRef = useRef<HTMLInputElement>(null)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    mode: "onBlur",
  })

  const fieldRefs: Record<string, React.RefObject<HTMLInputElement | null>> = {
    email: emailRef,
    password: passwordRef,
  }

  const onSubmit = async (data: LoginInput) => {
    setServerError(null)
    setIsSubmitting(true)

    try {
      const result = await loginUser(data)
      if (result.success) {
        router.push("/")
        router.refresh()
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
  const { ref: passwordFormRef, ...passwordRest } = register("password")

  return (
    <Card className="w-full max-w-[400px] shadow-[var(--shadow-elevated)]">
      <CardHeader className="space-y-1.5">
        <CardTitle className="text-2xl tracking-tight">Sign in</CardTitle>
        <CardDescription className="font-body text-sm">Enter your credentials to access your account</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit, onError)} noValidate className="flex flex-col gap-4">
          {resetSuccess && (
            <div role="status" className="rounded-md bg-green-50 p-3 text-sm text-green-800">
              Your password has been reset successfully. Please sign in with your new password.
            </div>
          )}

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

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="password">Password</Label>
            <PasswordInput
              id="password"
              autoComplete="current-password"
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
                Signing in...
              </>
            ) : (
              "Sign in"
            )}
          </Button>

          <div className="flex flex-col items-center gap-2 font-body text-sm text-muted-foreground">
            <Link href="/reset-password" className="font-medium text-primary underline-offset-4 hover:underline">
              Forgot your password?
            </Link>
            <p>
              Don&apos;t have an account?{" "}
              <Link href="/register" className="font-medium text-primary underline-offset-4 hover:underline">
                Sign up
              </Link>
            </p>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
