import { z } from "zod"

export const subscribeSchema = z.object({
  plan: z.enum(["explorer", "enthusiast", "connoisseur"], {
    message: "Please select a subscription plan",
  }),
})

export type SubscribeInput = z.infer<typeof subscribeSchema>

export const changePlanSchema = z.object({
  plan: z.enum(["explorer", "enthusiast", "connoisseur"], {
    message: "Please select a subscription plan",
  }),
})

export type ChangePlanInput = z.infer<typeof changePlanSchema>
