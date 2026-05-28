import { create } from "zustand"
import type { Product } from "@/types/product.types"
import { products as initialProducts } from "@/lib/data/products"

interface ProductStore {
  products: Product[]
  addProduct: (product: Product) => void
  updateProduct: (id: string, product: Partial<Product>) => void
  bulkAddProducts: (products: Product[]) => void
  deleteProduct: (id: string) => void
  toggleStatus: (id: string) => void
}

function loadFromStorage(): Product[] {
  if (typeof window === "undefined") return initialProducts
  try {
    const stored = localStorage.getItem("otaku-products")
    if (stored) {
      const parsed = JSON.parse(stored) as Product[]
      if (Array.isArray(parsed) && parsed.length > 0) return parsed
    }
  } catch {}
  return initialProducts
}

function saveToStorage(products: Product[]) {
  if (typeof window === "undefined") return
  try {
    localStorage.setItem("otaku-products", JSON.stringify(products))
  } catch {}
}

let nextId = loadFromStorage().reduce((max, p) => Math.max(max, Number(p.id) || 0), 0) + 1

function generateId(): string {
  return String(nextId++)
}

export const useProductStore = create<ProductStore>((set) => ({
  products: loadFromStorage(),

  addProduct: (product) =>
    set((state) => {
      const newProduct = { ...product, id: generateId() }
      const updated = [...state.products, newProduct]
      saveToStorage(updated)
      return { products: updated }
    }),

  updateProduct: (id, updates) =>
    set((state) => {
      const updated = state.products.map((p) =>
        p.id === id ? { ...p, ...updates, id } : p,
      )
      saveToStorage(updated)
      return { products: updated }
    }),

  bulkAddProducts: (newProducts) =>
    set((state) => {
      const withIds = newProducts.map((p) => ({ ...p, id: generateId() }))
      const updated = [...state.products, ...withIds]
      saveToStorage(updated)
      return { products: updated }
    }),

  deleteProduct: (id) =>
    set((state) => {
      const updated = state.products.filter((p) => p.id !== id)
      saveToStorage(updated)
      return { products: updated }
    }),

  toggleStatus: (id) =>
    set((state) => {
      const updated = state.products.map((p) =>
        p.id === id
          ? { ...p, inStock: !p.inStock, stock: p.inStock ? 0 : (p.stock > 0 ? p.stock : 1) }
          : p,
      )
      saveToStorage(updated)
      return { products: updated }
    }),
}))
