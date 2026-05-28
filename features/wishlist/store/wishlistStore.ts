import { create } from "zustand"
import type { Product } from "@/types/product.types"

interface WishlistState {
  items: Product[]
  addItem: (product: Product) => void
  removeItem: (productId: string) => void
  toggleItem: (product: Product) => void
  isInWishlist: (productId: string) => boolean
  clearWishlist: () => void
}

export const useWishlistStore = create<WishlistState>((set, get) => ({
  items: [],

  addItem: (product) =>
    set((state) => {
      if (state.items.find((p) => p.id === product.id)) return state
      return { items: [...state.items, product] }
    }),

  removeItem: (productId) =>
    set((state) => ({
      items: state.items.filter((p) => p.id !== productId),
    })),

  toggleItem: (product) => {
    const exists = get().items.find((p) => p.id === product.id)
    if (exists) {
      set((state) => ({ items: state.items.filter((p) => p.id !== product.id) }))
    } else {
      set((state) => ({ items: [...state.items, product] }))
    }
  },

  isInWishlist: (productId) => get().items.some((p) => p.id === productId),

  clearWishlist: () => set({ items: [] }),
}))
