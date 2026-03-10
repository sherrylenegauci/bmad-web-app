"use server"

import { db } from "@/lib/db"
import { orders, order_items } from "@/lib/db/schema/orders"
import { checkoutSchema, type CheckoutInput } from "@/lib/validations/checkout"
import { validateStock, decrementStock } from "@/lib/services/stock"
import { getPaymentProvider } from "@/lib/services/payment"
import { getCurrentUser } from "@/lib/auth/session"
import { revalidatePath } from "next/cache"

function generateOrderNumber(): string {
  const now = new Date()
  const date = now.toISOString().slice(0, 10).replace(/-/g, "")
  const random = Math.floor(10000 + Math.random() * 90000)
  return `BB-${date}-${random}`
}

export async function createOrder(input: unknown) {
  const parsed = checkoutSchema.safeParse(input)
  if (!parsed.success) {
    return {
      success: false as const,
      error: {
        code: "VALIDATION_ERROR",
        message: parsed.error.issues[0].message,
      },
    }
  }

  const { details, payment, items } = parsed.data

  // Validate stock
  const stockResult = await validateStock(
    items.map((item) => ({
      productId: item.productId,
      productType: item.productType,
      productName: item.productName,
      quantity: item.quantity,
    }))
  )

  if (!stockResult.valid) {
    const itemNames = stockResult.unavailableItems
      .map((i) => i.productName)
      .join(", ")
    return {
      success: false as const,
      error: {
        code: "OUT_OF_STOCK",
        message: `The following items are out of stock or have insufficient quantity: ${itemNames}`,
        unavailableItems: stockResult.unavailableItems,
      },
    }
  }

  // Process payment
  const paymentProvider = getPaymentProvider()
  const total = items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  )
  const paymentResult = await paymentProvider.process(total, {
    cardNumber: payment.cardNumber,
    expiryMonth: payment.expiryMonth,
    expiryYear: payment.expiryYear,
    cvc: payment.cvc,
    nameOnCard: payment.nameOnCard,
  })

  if (!paymentResult.success) {
    return {
      success: false as const,
      error: {
        code: "PAYMENT_FAILED",
        message: paymentResult.error || "Payment processing failed. Please try again.",
      },
    }
  }

  // Get current user (may be null for guest checkout)
  const user = await getCurrentUser()

  const orderNumber = generateOrderNumber()
  const shippingAddress = [
    details.addressLine1,
    details.addressLine2,
    details.city,
    details.postcode,
    details.country,
  ]
    .filter(Boolean)
    .join(", ")

  // Create order and order items, decrement stock
  try {
    const [newOrder] = await db
      .insert(orders)
      .values({
        order_number: orderNumber,
        user_id: user?.id ?? null,
        guest_email: user ? null : details.email,
        status: "pending",
        total,
        shipping_address: shippingAddress,
      })
      .returning({ id: orders.id, order_number: orders.order_number })

    // Insert order items
    await db.insert(order_items).values(
      items.map((item) => ({
        order_id: newOrder.id,
        product_type: item.productType as "coffee" | "vinyl",
        product_id: item.productId,
        product_name: item.productName,
        quantity: item.quantity,
        unit_price: item.unitPrice,
      }))
    )

    // Decrement stock
    await decrementStock(
      items.map((item) => ({
        productId: item.productId,
        productType: item.productType,
        productName: item.productName,
        quantity: item.quantity,
      }))
    )

    revalidatePath("/")

    return {
      success: true as const,
      data: {
        orderId: newOrder.id,
        orderNumber: newOrder.order_number,
      },
    }
  } catch (err) {
    console.error("Order creation failed:", err)
    const message =
      err instanceof Error && err.message.includes("does not exist")
        ? "Order system is being updated. Please run database migrations and try again."
        : "Failed to create your order. Please try again."
    return {
      success: false as const,
      error: {
        code: "ORDER_CREATION_FAILED",
        message,
      },
    }
  }
}
