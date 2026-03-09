"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useCartStore } from "@/stores/cart-store"
import { createOrder } from "@/app/actions/orders"
import { CheckoutProgress } from "@/components/checkout/CheckoutProgress"
import { OrderSummary } from "@/components/checkout/OrderSummary"
import { DetailsStep } from "@/components/checkout/DetailsStep"
import { PaymentStep } from "@/components/checkout/PaymentStep"
import { PaymentProcessing } from "@/components/checkout/PaymentProcessing"
import type { DetailsInput } from "@/lib/validations/checkout"
import type { PaymentInput } from "@/lib/validations/checkout"

export default function CheckoutPage() {
  const router = useRouter()
  const items = useCartStore((s) => s.items)
  const clearCart = useCartStore((s) => s.clearCart)

  const [step, setStep] = useState(1)
  const [detailsData, setDetailsData] = useState<DetailsInput | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true) // eslint-disable-line react-hooks/set-state-in-effect -- hydration check pattern
  }, [])

  useEffect(() => {
    if (mounted && items.length === 0) {
      router.replace("/cart")
    }
  }, [mounted, items.length, router])

  if (!mounted || items.length === 0) {
    return null
  }

  function handleDetailsNext(data: DetailsInput) {
    setDetailsData(data)
    setStep(2)
    setError(null)
  }

  async function handlePaymentSubmit(paymentData: PaymentInput) {
    if (!detailsData) return

    setIsProcessing(true)
    setError(null)

    try {
      const result = await createOrder({
        details: detailsData,
        payment: paymentData,
        items: items.map((item) => ({
          productId: item.productId,
          productType: item.productType,
          productName: item.productName,
          quantity: item.quantity,
          unitPrice: item.unitPrice,
        })),
      })

      if (result.success) {
        clearCart()
        router.push(`/checkout/confirmation?order=${result.data.orderNumber}`)
      } else {
        setIsProcessing(false)
        if (result.error.code === "OUT_OF_STOCK") {
          setError(result.error.message)
        } else if (result.error.code === "PAYMENT_FAILED") {
          setError(result.error.message)
        } else if (result.error.code === "VALIDATION_ERROR") {
          setError(result.error.message)
        } else {
          setError("Something went wrong. Please try again.")
        }
      }
    } catch {
      setIsProcessing(false)
      setError("An unexpected error occurred. Please try again.")
    }
  }

  return (
    <>
      {isProcessing && <PaymentProcessing />}
      <div className="container mx-auto max-w-6xl px-4 py-8">
        <h1 className="mb-6 text-2xl font-bold">Checkout</h1>
        <CheckoutProgress currentStep={step} />

        {error && (
          <div
            className="mb-6 rounded-lg border border-destructive/50 bg-destructive/10 p-4 text-sm text-destructive"
            role="alert"
          >
            {error}
          </div>
        )}

        <div className="grid gap-8 lg:grid-cols-[1fr,380px]">
          <div>
            {step === 1 && (
              <DetailsStep
                defaultValues={detailsData ?? undefined}
                onNext={handleDetailsNext}
              />
            )}
            {step === 2 && (
              <PaymentStep
                onBack={() => setStep(1)}
                onSubmit={handlePaymentSubmit}
                isProcessing={isProcessing}
              />
            )}
          </div>
          <div className="max-lg:order-first">
            <OrderSummary items={items} />
          </div>
        </div>
      </div>
    </>
  )
}
