"use client"

import Link from "next/link"
import Image from "next/image"
import { Heart } from "lucide-react"
import { useWishlistStore } from "@/features/wishlist/store/wishlistStore"
import { useCartStore } from "@/features/cart/store/cartStore"
import AccountLayout from "@/features/account/components/AccountLayout"

export default function WishlistPage() {
  const items = useWishlistStore((s) => s.items)
  const removeItem = useWishlistStore((s) => s.removeItem)
  const addItem = useCartStore((s) => s.addItem)

  return (
    <AccountLayout activeTab="wishlist">
      {items.length === 0 ? (
        <div className="text-center py-16">
          <div className="w-12 h-12 mx-auto mb-4 rounded-2xl bg-gray-50 flex items-center justify-center text-gray-300">
            <Heart className="w-5 h-5" strokeWidth={2} />
          </div>
          <h1 className="font-heading text-2xl font-bold mb-2">Wishlist</h1>
          <p className="text-text-muted mb-6">Your wishlist is empty.</p>
          <Link
            href="/shop"
            className="bg-accent text-white px-8 py-3 rounded-lg font-semibold hover:bg-accent-dark transition-colors inline-block"
          >
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="bg-white border border-gray-100 rounded-3xl shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-100">
            <h1 className="font-heading text-xl font-bold text-primary">
              Wishlist <span className="text-gray-400 font-medium text-base">({items.length})</span>
            </h1>
          </div>
          <div className="divide-y divide-gray-50">
            {items.map((product) => (
              <div key={product.id} className="flex items-center gap-4 p-4 md:p-5 hover:bg-gray-50/50 transition-colors">
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-xl overflow-hidden bg-gray-100 border border-gray-100 flex-shrink-0 relative">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover"
                    sizes="80px"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <Link
                    href={`/products/${product.id}`}
                    className="font-bold text-sm text-primary hover:text-accent transition-colors line-clamp-1"
                  >
                    {product.name}
                  </Link>
                  <p className="text-xs text-gray-400 mt-0.5">{product.series} Series</p>
                  <p className="font-bold text-sm text-accent mt-1">৳{Number(product.price).toLocaleString()}</p>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <button
                    onClick={() => addItem(product)}
                    className="text-xs font-bold text-white bg-accent hover:bg-accent-dark px-4 py-2.5 rounded-xl transition-all cursor-pointer"
                  >
                    Add to Cart
                  </button>
                  <button
                    onClick={() => removeItem(product.id)}
                    className="p-2.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all cursor-pointer"
                    title="Remove from wishlist"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </AccountLayout>
  )
}
