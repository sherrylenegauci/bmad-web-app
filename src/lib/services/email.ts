export interface OrderConfirmationDetails {
  orderId: string
  items: { name: string; quantity: number; unitPrice: number; lineTotal: number }[]
  total: number
  shippingAddress: string | null
}

export interface EmailService {
  sendPasswordResetEmail(to: string, resetUrl: string): Promise<void>
  sendOrderConfirmation(to: string, orderDetails: OrderConfirmationDetails): Promise<void>
}

class ConsoleEmailService implements EmailService {
  async sendPasswordResetEmail(to: string, resetUrl: string): Promise<void> {
    console.log(`[EMAIL] Password reset for ${to}: ${resetUrl}`)
  }

  async sendOrderConfirmation(to: string, orderDetails: OrderConfirmationDetails): Promise<void> {
    console.log(`[EMAIL] Order confirmation for ${to}:`)
    console.log(`  Order ID: ${orderDetails.orderId}`)
    console.log(`  Items: ${orderDetails.items.map((i) => `${i.name} x${i.quantity}`).join(", ")}`)
    console.log(`  Total: £${(orderDetails.total / 100).toFixed(2)}`)
    console.log(`  Shipping: ${orderDetails.shippingAddress ?? "N/A"}`)
  }
}

export function getEmailService(): EmailService {
  return new ConsoleEmailService()
}
