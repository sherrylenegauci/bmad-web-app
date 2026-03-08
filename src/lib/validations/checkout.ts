import { z } from "zod"

export const detailsSchema = z.object({
  email: z
    .string()
    .min(1, "Email is required")
    .trim()
    .toLowerCase()
    .email("Please enter a valid email address")
    .max(255),
  name: z.string().min(1, "Name is required").max(255),
  addressLine1: z.string().min(1, "Address is required").max(255),
  addressLine2: z.string().max(255).optional().default(""),
  city: z.string().min(1, "City is required").max(255),
  postcode: z
    .string()
    .min(1, "Postcode is required")
    .max(10)
    .regex(/^[A-Za-z0-9\s-]+$/, "Please enter a valid postcode"),
  country: z.string().default("GB"),
})

export type DetailsInput = z.infer<typeof detailsSchema>

export const paymentSchema = z.object({
  cardNumber: z
    .string()
    .min(1, "Card number is required")
    .regex(/^\d{4}\s?\d{4}\s?\d{4}\s?\d{4}$/, "Please enter a valid 16-digit card number"),
  expiryMonth: z
    .string()
    .min(1, "Expiry month is required")
    .regex(/^(0[1-9]|1[0-2])$/, "Please enter a valid month (01-12)"),
  expiryYear: z
    .string()
    .min(1, "Expiry year is required")
    .regex(/^\d{2}$/, "Please enter a valid year (e.g. 27)"),
  cvc: z
    .string()
    .min(1, "CVC is required")
    .regex(/^\d{3,4}$/, "Please enter a valid CVC"),
  nameOnCard: z.string().min(1, "Name on card is required").max(255),
})

export type PaymentInput = z.infer<typeof paymentSchema>

export const cartItemSchema = z.object({
  productId: z.string().uuid(),
  productType: z.enum(["coffee", "vinyl"]),
  productName: z.string().min(1),
  quantity: z.number().int().positive(),
  unitPrice: z.number().int().nonnegative(),
})

export type CartItemInput = z.infer<typeof cartItemSchema>

export const checkoutSchema = z.object({
  details: detailsSchema,
  payment: paymentSchema,
  items: z.array(cartItemSchema).min(1, "Cart must not be empty"),
})

export type CheckoutInput = z.infer<typeof checkoutSchema>
