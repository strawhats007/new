"use client"

import { useEffect, useRef } from "react"
import { useAuth } from "@/features/auth"
import { useCartStore } from "@/features/cart/store/cartStore"
import { fetchCartFromSupabase, syncCartToSupabase } from "@/features/cart/services/cartService"
import { products } from "@/lib/data/products"

export function CartInit() {
  const { user } = useAuth()
  const items = useCartStore((s) => s.items)
  const setItems = useCartStore((s) => s.setItems)
  const loaded = useRef(false)
  const prevItemsRef = useRef("")

  useEffect(() => {
    if (!user || loaded.current) return

    const load = async () => {
      try {
        const cartItems = await fetchCartFromSupabase(user.id)
        if (cartItems.length === 0) return

        const resolved = cartItems
          .map((ci) => {
            const product = products.find((p) => p.id === ci.productId)
            return product ? { product, quantity: ci.quantity } : null
          })
          .filter((item): item is { product: (typeof products)[number]; quantity: number } => item !== null)

        if (resolved.length > 0) {
          setItems(resolved)
        }
      } catch {
        // cart fetch failed silently
      } finally {
        loaded.current = true
      }
    }
    load()
  }, [user, setItems])

  useEffect(() => {
    if (!user || !loaded.current) return

    const snapshot = items.map((i) => `${i.product.id}:${i.quantity}`).join(",")
    if (snapshot === prevItemsRef.current) return
    prevItemsRef.current = snapshot

    const timer = setTimeout(async () => {
      try {
        await syncCartToSupabase(
          user.id,
          items.map((i) => ({ productId: i.product.id, quantity: i.quantity })),
        )
      } catch {
        // sync failed silently
      }
    }, 1000)

    return () => clearTimeout(timer)
  }, [items, user])

  return null
}
