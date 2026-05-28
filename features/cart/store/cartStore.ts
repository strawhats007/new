import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { Product } from "@/types/product.types"

export interface CartItem {
  product: Product
  quantity: number
}

interface CartState {
  items: CartItem[]
  addItem: (product: Product) => void
  removeItem: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
  totalItems: () => number
  totalPrice: () => number
  discountPercent: number
  setDiscount: (percent: number) => void
  setItems: (items: CartItem[]) => void
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      discountPercent: 0,

      addItem: (product) =>
        set((state) => {
          const existing = state.items.find((i) => i.product.id === product.id)
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i,
              ),
            }
          }
          return { items: [...state.items, { product, quantity: 1 }] }
        }),

      removeItem: (productId) =>
        set((state) => ({
          items: state.items.filter((i) => i.product.id !== productId),
        })),

      updateQuantity: (productId, quantity) =>
        set((state) => ({
          items:
            quantity <= 0
              ? state.items.filter((i) => i.product.id !== productId)
              : state.items.map((i) =>
                  i.product.id === productId ? { ...i, quantity } : i,
                ),
        })),

      setItems: (items) => set({ items }),

      clearCart: () => set({ items: [], discountPercent: 0 }),

      totalItems: () => get().items.reduce((sum, i) => sum + i.quantity, 0),

      totalPrice: () => {
        const subtotal = get().items.reduce(
          (sum, i) => sum + i.product.price * i.quantity,
          0,
        )
        const discount = get().discountPercent
        return discount > 0 ? subtotal * (1 - discount / 100) : subtotal
      },

      setDiscount: (percent) => set({ discountPercent: percent }),
    }),
    { name: "otaku-cart" },
  ),
)
