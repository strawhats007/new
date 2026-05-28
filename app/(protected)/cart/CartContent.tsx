"use client"

import Link from "next/link"
import Image from "next/image"
import { useCartStore } from "@/features/cart/store/cartStore"

export function CartContent() {
  const items = useCartStore((s) => s.items)
  const updateQuantity = useCartStore((s) => s.updateQuantity)
  const removeItem = useCartStore((s) => s.removeItem)
  const totalPrice = useCartStore((s) => s.totalPrice())

  const subtotal = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0)
  const deliveryFee = 150
  const total = subtotal + deliveryFee

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-[1600px] px-6 md:px-16 py-16 text-center">
        <h1 className="font-heading text-2xl md:text-3xl font-bold mb-4">Your Cart</h1>
        <p className="text-text-muted mb-6">Your cart is empty.</p>
        <Link
          href="/shop"
          className="inline-block bg-accent text-white px-8 py-3 rounded-lg font-semibold hover:bg-accent-dark transition-colors"
        >
          Continue Shopping
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-[1600px] px-6 md:px-16 py-8">
      <h1 className="font-heading text-3xl font-bold mb-8">Your Cart</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <div
              key={item.product.id}
              className="flex gap-4 bg-card rounded-lg p-4 shadow-sm"
            >
              <div className="w-20 h-20 shrink-0 bg-gray-100 rounded-lg overflow-hidden relative">
                <Image
                  src={item.product.image}
                  alt={item.product.name}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-sm truncate">{item.product.name}</h3>
                <p className="text-accent font-bold mt-1">
                  ৳{item.product.price.toLocaleString()}
                </p>
                <div className="flex items-center gap-3 mt-2">
                  <button
                    onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                    className="w-11 h-11 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors cursor-pointer"
                  >
                    -
                  </button>
                  <span className="font-semibold w-8 text-center">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                    className="w-11 h-11 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors cursor-pointer"
                  >
                    +
                  </button>
                  <button
                    onClick={() => removeItem(item.product.id)}
                    className="ml-auto px-3 py-2 text-sm text-red-500 hover:text-red-700 transition-colors cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-card rounded-lg p-6 shadow-sm h-fit">
          <h3 className="font-heading font-bold text-lg mb-4">Order Summary</h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-text-muted">Subtotal</span>
              <span className="font-semibold">৳{subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-muted">Delivery</span>
              <span className="font-semibold">৳{deliveryFee}</span>
            </div>
            <div className="border-t pt-3 flex justify-between text-base">
              <span className="font-bold">Total</span>
              <span className="font-bold text-accent">৳{total.toLocaleString()}</span>
            </div>
          </div>
          <Link
            href="/checkout"
            className="block text-center bg-accent hover:bg-accent-dark text-white py-3 rounded-xl font-semibold mt-6 transition-all hover:scale-[1.02]"
          >
            Proceed to Checkout
          </Link>
        </div>
      </div>
    </div>
  )
}
