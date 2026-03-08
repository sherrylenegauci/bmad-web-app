"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { detailsSchema, type DetailsInput } from "@/lib/validations/checkout"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"

interface DetailsStepProps {
  defaultValues?: Partial<DetailsInput>
  onNext: (data: DetailsInput) => void
}

export function DetailsStep({ defaultValues, onNext }: DetailsStepProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<DetailsInput>({
    resolver: zodResolver(detailsSchema),
    defaultValues: {
      email: "",
      name: "",
      addressLine1: "",
      addressLine2: "",
      city: "",
      postcode: "",
      country: "GB",
      ...defaultValues,
    },
    mode: "onBlur",
  })

  return (
    <form
      onSubmit={handleSubmit(onNext)}
      className="space-y-4"
      noValidate
    >
      <h2 className="text-xl font-semibold">Your Details</h2>

      <div className="space-y-1.5">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          type="email"
          autoComplete="email"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "email-error" : undefined}
          {...register("email")}
        />
        {errors.email && (
          <p id="email-error" className="text-sm text-destructive" role="alert">
            {errors.email.message}
          </p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="name">Full Name</Label>
        <Input
          id="name"
          type="text"
          autoComplete="name"
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "name-error" : undefined}
          {...register("name")}
        />
        {errors.name && (
          <p id="name-error" className="text-sm text-destructive" role="alert">
            {errors.name.message}
          </p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="addressLine1">Address Line 1</Label>
        <Input
          id="addressLine1"
          type="text"
          autoComplete="address-line1"
          aria-invalid={!!errors.addressLine1}
          aria-describedby={
            errors.addressLine1 ? "addressLine1-error" : undefined
          }
          {...register("addressLine1")}
        />
        {errors.addressLine1 && (
          <p
            id="addressLine1-error"
            className="text-sm text-destructive"
            role="alert"
          >
            {errors.addressLine1.message}
          </p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="addressLine2">Address Line 2 (optional)</Label>
        <Input
          id="addressLine2"
          type="text"
          autoComplete="address-line2"
          {...register("addressLine2")}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="city">City</Label>
          <Input
            id="city"
            type="text"
            autoComplete="address-level2"
            aria-invalid={!!errors.city}
            aria-describedby={errors.city ? "city-error" : undefined}
            {...register("city")}
          />
          {errors.city && (
            <p id="city-error" className="text-sm text-destructive" role="alert">
              {errors.city.message}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="postcode">Postcode</Label>
          <Input
            id="postcode"
            type="text"
            autoComplete="postal-code"
            aria-invalid={!!errors.postcode}
            aria-describedby={errors.postcode ? "postcode-error" : undefined}
            {...register("postcode")}
          />
          {errors.postcode && (
            <p
              id="postcode-error"
              className="text-sm text-destructive"
              role="alert"
            >
              {errors.postcode.message}
            </p>
          )}
        </div>
      </div>

      <input type="hidden" {...register("country")} />

      <Button type="submit" size="lg" className="w-full">
        Continue to Payment
      </Button>
    </form>
  )
}
