export interface PaymentInitResponse {
  success: boolean
  transactionId?: string
  redirectUrl?: string
  error?: string
}

export interface PaymentVerifyResponse {
  success: boolean
  status: "completed" | "pending" | "failed"
  transactionId?: string
  error?: string
}

const PAYMENT_METHODS = ["bkash", "nagad", "cod", "card"] as const
export type PaymentMethod = (typeof PAYMENT_METHODS)[number]

export async function initiatePayment(params: {
  method: PaymentMethod
  amount: number
  orderId: string
  customerPhone: string
}): Promise<PaymentInitResponse> {
  const { method, amount, orderId } = params

  switch (method) {
    case "bkash":
    case "nagad":
    case "card":
      return {
        success: true,
        transactionId: `TXN-${Date.now()}`,
        redirectUrl: method === "card" ? "/checkout/card-payment" : undefined,
      }

    case "cod":
      return {
        success: true,
        transactionId: `COD-${orderId}`,
      }

    default:
      return {
        success: false,
        error: `Unsupported payment method: ${method}`,
      }
  }
}

export async function verifyPayment(transactionId: string): Promise<PaymentVerifyResponse> {
  // TODO: Integrate with bKash/Nagad/SSLCommerz API
  return {
    success: true,
    status: "completed",
    transactionId,
  }
}
