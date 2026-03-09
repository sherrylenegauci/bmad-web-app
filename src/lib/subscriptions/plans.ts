export interface SubscriptionPlan {
  id: "explorer" | "enthusiast" | "connoisseur"
  name: string
  frequency: string
  description: string
  price: number // pence
  bagsPerMonth: number
}

export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: "explorer",
    name: "Explorer",
    frequency: "Monthly",
    description: "One bag of hand-picked single-origin coffee delivered to your door every month.",
    price: 999,
    bagsPerMonth: 1,
  },
  {
    id: "enthusiast",
    name: "Enthusiast",
    frequency: "Bi-weekly",
    description: "Two bags per month — a new origin every fortnight to broaden your palate.",
    price: 1799,
    bagsPerMonth: 2,
  },
  {
    id: "connoisseur",
    name: "Connoisseur",
    frequency: "Weekly",
    description: "Four bags per month for the truly devoted. A fresh roast waiting every week.",
    price: 2999,
    bagsPerMonth: 4,
  },
]

export function getPlanById(id: string): SubscriptionPlan | undefined {
  return SUBSCRIPTION_PLANS.find((p) => p.id === id)
}
