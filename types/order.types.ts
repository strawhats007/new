export interface OrderItem {
  id: string
  name: string
  price: number
  quantity: number
}

export interface Order {
  id: string
  orderId: string
  customerName: string
  phone: string
  email: string
  address: string
  city: string
  products: OrderItem[]
  subtotal: number
  deliveryFee: number
  total: number
  paymentMethod: "bkash" | "nagad" | "card" | "cod"
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled"
  createdAt: string
}

export interface DiscountCode {
  code: string
  percentage: number
  expiryDate?: string
  active: boolean
}
