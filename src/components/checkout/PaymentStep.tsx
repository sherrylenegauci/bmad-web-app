"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { paymentSchema, type PaymentInput } from "@/lib/validations/checkout"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"

interface PaymentStepProps {
  onBack: () => void
  onSubmit: (data: PaymentInput) => void
  isProcessing: boolean
}

export function PaymentStep({ onBack, onSubmit, isProcessing }: PaymentStepProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PaymentInput>({
    resolver: zodResolver(paymentSchema),
    defaultValues: {
      cardNumber: "",
      expiryMonth: "",
      expiryYear: "",
      cvc: "",
      nameOnCard: "",
    },
    mode: "onBlur",
  })

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4"
      noValidate
    >
      <h2 className="text-xl font-semibold">Payment Details</h2>

      {process.env.NODE_ENV !== "production" && (
        <div role="note" aria-label="Test mode information" className="rounded-lg border border-blue-200 bg-blue-50 p-3 text-sm text-blue-800 dark:border-blue-800 dark:bg-blue-950/50 dark:text-blue-200">
          <p className="font-medium">Test Mode</p>
          <p className="mt-0.5">Use card <span className="font-mono">4242 4242 4242 4242</span>, any future date, and any 3-digit CVC.</p>
        </div>
      )}

      <div className="space-y-1.5">
        <Label htmlFor="nameOnCard">Name on Card</Label>
        <Input
          id="nameOnCard"
          type="text"
          autoComplete="cc-name"
          aria-invalid={!!errors.nameOnCard}
          aria-describedby={errors.nameOnCard ? "nameOnCard-error" : undefined}
          disabled={isProcessing}
          {...register("nameOnCard")}
        />
        {errors.nameOnCard && (
          <p id="nameOnCard-error" className="text-sm text-destructive" role="alert">
            {errors.nameOnCard.message}
          </p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="cardNumber">Card Number</Label>
        <Input
          id="cardNumber"
          type="text"
          inputMode="numeric"
          autoComplete="cc-number"
          placeholder="1234 5678 9012 3456"
          aria-invalid={!!errors.cardNumber}
          aria-describedby={errors.cardNumber ? "cardNumber-error" : undefined}
          disabled={isProcessing}
          {...register("cardNumber")}
        />
        {errors.cardNumber && (
          <p id="cardNumber-error" className="text-sm text-destructive" role="alert">
            {errors.cardNumber.message}
          </p>
        )}
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="expiryMonth">Month</Label>
          <Input
            id="expiryMonth"
            type="text"
            inputMode="numeric"
            autoComplete="cc-exp-month"
            placeholder="MM"
            maxLength={2}
            aria-invalid={!!errors.expiryMonth}
            aria-describedby={
              errors.expiryMonth ? "expiryMonth-error" : undefined
            }
            disabled={isProcessing}
            {...register("expiryMonth")}
          />
          {errors.expiryMonth && (
            <p
              id="expiryMonth-error"
              className="text-sm text-destructive"
              role="alert"
            >
              {errors.expiryMonth.message}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="expiryYear">Year</Label>
          <Input
            id="expiryYear"
            type="text"
            inputMode="numeric"
            autoComplete="cc-exp-year"
            placeholder="YY"
            maxLength={2}
            aria-invalid={!!errors.expiryYear}
            aria-describedby={
              errors.expiryYear ? "expiryYear-error" : undefined
            }
            disabled={isProcessing}
            {...register("expiryYear")}
          />
          {errors.expiryYear && (
            <p
              id="expiryYear-error"
              className="text-sm text-destructive"
              role="alert"
            >
              {errors.expiryYear.message}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="cvc">CVC</Label>
          <Input
            id="cvc"
            type="text"
            inputMode="numeric"
            autoComplete="cc-csc"
            placeholder="123"
            maxLength={4}
            aria-invalid={!!errors.cvc}
            aria-describedby={errors.cvc ? "cvc-error" : undefined}
            disabled={isProcessing}
            {...register("cvc")}
          />
          {errors.cvc && (
            <p id="cvc-error" className="text-sm text-destructive" role="alert">
              {errors.cvc.message}
            </p>
          )}
        </div>
      </div>

      <div className="flex gap-3 pt-2">
        <Button
          type="button"
          variant="outline"
          size="lg"
          onClick={onBack}
          disabled={isProcessing}
        >
          Back
        </Button>
        <Button type="submit" size="lg" className="flex-1" disabled={isProcessing}>
          {isProcessing ? "Processing..." : "Place Order"}
        </Button>
      </div>
    </form>
  )
}
