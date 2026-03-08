"use client"

import { useState, useRef } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useRouter } from "next/navigation"
import { registerSchema, type RegisterInput } from "@/lib/validators/auth"
import { registerPostCheckout } from "@/app/actions/checkout"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Spinner } from "@/components/ui/spinner"

interface PostCheckoutRegistrationProps {
  orderId: string
  guestEmail: string | null
}

export function PostCheckoutRegistration({ orderId, guestEmail }: PostCheckoutRegistrationProps) {
  const router = useRouter()
  const [serverError, setServerError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const nameRef = useRef<HTMLInputElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)
  const passwordRef = useRef<HTMLInputElement>(null)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
    mode: "onBlur",
    defaultValues: {
      email: guestEmail ?? "",
      name: "",
      password: "",
    },
  })

  const fieldRefs: Record<string, React.RefObject<HTMLInputElement | null>> = {
    name: nameRef,
    email: emailRef,
    password: passwordRef,
  }

  const onSubmit = async (data: RegisterInput) => {
    setServerError(null)
    setIsSubmitting(true)

    try {
      const result = await registerPostCheckout({ ...data, orderId })
      if (result.success) {
        setIsSuccess(true)
        router.push("/account/orders")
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

  const { ref: nameFormRef, ...nameRest } = register("name")
  const { ref: emailFormRef, ...emailRest } = register("email")
  const { ref: passwordFormRef, ...passwordRest } = register("password")

  if (isSuccess) {
    return (
      <Card className="mb-6 shadow-[var(--shadow-elevated)]">
        <CardContent className="py-6 text-center">
          <p className="font-body text-sm text-muted-foreground">
            Account created! Redirecting to your orders...
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="mb-6 shadow-[var(--shadow-elevated)]">
      <CardHeader className="space-y-1.5">
        <CardTitle className="text-xl tracking-tight">Save your order history</CardTitle>
        <CardDescription className="font-body text-sm">
          Create a free account to track this order and future purchases
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit, onError)} noValidate className="flex flex-col gap-4">
          {serverError && (
            <div role="alert" className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">
              {serverError}
            </div>
          )}

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="post-checkout-name">Name</Label>
            <Input
              id="post-checkout-name"
              type="text"
              autoComplete="name"
              aria-describedby={errors.name ? "post-checkout-name-error" : undefined}
              aria-invalid={!!errors.name}
              ref={(e) => {
                nameFormRef(e)
                ;(nameRef as React.MutableRefObject<HTMLInputElement | null>).current = e
              }}
              {...nameRest}
            />
            {errors.name && (
              <p id="post-checkout-name-error" className="text-sm text-destructive" role="alert">
                {errors.name.message}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="post-checkout-email">Email</Label>
            <Input
              id="post-checkout-email"
              type="email"
              autoComplete="email"
              readOnly={!!guestEmail}
              aria-describedby={errors.email ? "post-checkout-email-error" : undefined}
              aria-invalid={!!errors.email}
              ref={(e) => {
                emailFormRef(e)
                ;(emailRef as React.MutableRefObject<HTMLInputElement | null>).current = e
              }}
              {...emailRest}
            />
            {errors.email && (
              <p id="post-checkout-email-error" className="text-sm text-destructive" role="alert">
                {errors.email.message}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="post-checkout-password">Password</Label>
            <Input
              id="post-checkout-password"
              type="password"
              autoComplete="new-password"
              aria-describedby={errors.password ? "post-checkout-password-error" : undefined}
              aria-invalid={!!errors.password}
              ref={(e) => {
                passwordFormRef(e)
                ;(passwordRef as React.MutableRefObject<HTMLInputElement | null>).current = e
              }}
              {...passwordRest}
            />
            {errors.password && (
              <p id="post-checkout-password-error" className="text-sm text-destructive" role="alert">
                {errors.password.message}
              </p>
            )}
          </div>

          <Button type="submit" disabled={isSubmitting} size="lg" className="mt-2">
            {isSubmitting ? (
              <>
                <Spinner className="mr-2 h-4 w-4" />
                Creating account...
              </>
            ) : (
              "Create account"
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
