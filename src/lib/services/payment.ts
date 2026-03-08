export interface CardDetails {
  cardNumber: string
  expiryMonth: string
  expiryYear: string
  cvc: string
  nameOnCard: string
}

export interface PaymentResult {
  success: boolean
  transactionId: string
  error?: string
}

export interface PaymentProvider {
  process(amount: number, cardDetails: CardDetails): Promise<PaymentResult>
}

function generateTransactionId(): string {
  return `txn_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`
}

class MockPaymentProvider implements PaymentProvider {
  async process(amount: number, _cardDetails: CardDetails): Promise<PaymentResult> {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 1500))

    if (amount <= 0) {
      return {
        success: false,
        transactionId: "",
        error: "Invalid payment amount",
      }
    }

    return {
      success: true,
      transactionId: generateTransactionId(),
    }
  }
}

let _provider: PaymentProvider | undefined

export function getPaymentProvider(): PaymentProvider {
  if (!_provider) {
    _provider = new MockPaymentProvider()
  }
  return _provider
}

/** Allow tests to inject a custom provider, or pass undefined to reset */
export function setPaymentProvider(provider: PaymentProvider | undefined): void {
  _provider = provider ?? undefined
}
