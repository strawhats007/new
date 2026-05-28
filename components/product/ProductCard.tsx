"use client"

import { useSyncExternalStore } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useCartStore } from "@/features/cart/store/cartStore"
import { useWishlistStore } from "@/features/wishlist/store/wishlistStore"
import type { Product } from "@/types/product.types"

function useHydrated() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  )
}

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const router = useRouter()
  const addItem = useCartStore((s) => s.addItem)
  const { items: wishlist, addItem: addWishlist, removeItem: removeWishlist } = useWishlistStore()
  const inWishlist = wishlist.some((item) => item.id === product.id)
  const hydrated = useHydrated()
  const inStock = hydrated ? product.inStock : true

  function handleAddToCart(e: React.MouseEvent) {
    e.preventDefault()
    e.stopPropagation()
    addItem(product)
  }

  function handleBuyNow(e: React.MouseEvent) {
    e.preventDefault()
    e.stopPropagation()
    addItem(product)
    router.push("/checkout")
  }

  function handleToggleWishlist(e: React.MouseEvent) {
    e.preventDefault()
    e.stopPropagation()
    if (inWishlist) {
      removeWishlist(product.id)
    } else {
      addWishlist(product)
    }
  }

  const isDiscounted = product.oldPrice && product.oldPrice > product.price
  const discountPercent = isDiscounted ? Math.round(((product.oldPrice! - product.price) / product.oldPrice!) * 100) : 0

  let badgeEl: React.ReactNode = null
  if (product.badge) {
    const b = product.badge.toLowerCase()
    let badgeClass = "bg-accent"
    if (b === "new" || b === "new!") badgeClass = "bg-emerald-600"
    else if (b === "hot" || b === "hot!") badgeClass = "bg-red-600"
    else if (b === "pre-order" || b === "upcoming") badgeClass = "bg-blue-600"
    else if (b.includes("%") || b.includes("sale")) badgeClass = "bg-sale"
    badgeEl = (
      <span className={`absolute top-3 left-3 text-white text-[10px] font-bold px-2.5 py-1 rounded-full ${badgeClass} z-20 shadow-sm`}>
        {product.badge}
      </span>
    )
  }

  return (
    <div className="product-card group flex flex-col h-[330px] sm:h-[400px] md:h-[490px] bg-white rounded-2xl md:rounded-3xl p-2 md:p-3 border border-black/5 hover:shadow-lg transition-all duration-300">
      <div className="relative overflow-hidden h-[180px] sm:h-[240px] md:h-[310px] rounded-xl md:rounded-2xl">
        <Link href={`/products/${product.id}`} className="block h-full w-full">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="w-full h-full object-cover transition-opacity duration-500 ease-in-out group-hover:opacity-0"
          />
          <Image
            src={product.image}
            alt={`${product.name} Hover`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-500 ease-in-out group-hover:opacity-100"
          />
        </Link>
        {badgeEl}

        {/* Out of Stock overlay - only rendered after hydration to avoid SSR mismatch */}
        {!inStock && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center z-20">
            <span className="bg-white text-primary px-3 py-1 rounded-full text-sm font-semibold">Out of Stock</span>
          </div>
        )}

        {/* Right action buttons */}
        <div className="absolute top-2 right-2 md:top-3 md:right-3 z-30 flex flex-col gap-1.5">
          <button
            onClick={handleToggleWishlist}
            className="bg-white/80 hover:bg-white text-accent p-1.5 md:p-2 rounded-full shadow-md transition-all hover:scale-110 cursor-pointer"
            title="Wishlist"
          >
            <svg
              className={`w-4 h-4 md:w-5 md:h-5 ${inWishlist ? "hidden" : "block"}`}
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
            <svg
              className={`w-4 h-4 md:w-5 md:h-5 ${inWishlist ? "block" : "hidden"}`}
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </button>
          <Link
            href={`/products/${product.id}`}
            className="hidden md:flex bg-white/80 hover:bg-white text-accent p-2 rounded-full shadow-md transition-all hover:scale-110 cursor-pointer opacity-0 group-hover:opacity-100 duration-300"
            title="Quick View"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </Link>
        </div>
      </div>

      <div className="p-1 md:p-3 flex flex-col justify-between flex-1">
        <div className="flex-grow flex flex-col justify-between">
          <Link href={`/products/${product.id}`} className="block hover:text-accent transition-colors mb-0.5">
            <h3 className="font-bold text-primary text-xs md:text-sm truncate leading-tight" title={product.name}>
              {product.name}
            </h3>
            <span className="text-[9px] md:text-xs text-gray-400 block truncate mt-0.5">{product.series}</span>
          </Link>
          <div className="mt-auto">
            <span className="text-accent font-bold text-sm md:text-base">
              ৳{product.price.toLocaleString()}
            </span>
            {isDiscounted && (
              <span className="text-gray-400 line-through text-xs ml-1">
                ৳{product.oldPrice!.toLocaleString()}
              </span>
            )}
          </div>
        </div>

        {inStock ? (
          <>
            <div className="hidden sm:flex gap-2 mt-2">
              <button
                onClick={handleAddToCart}
                className="flex-grow bg-gray-100 hover:bg-gray-200 hover:-translate-y-[3px] hover:shadow-md text-primary py-2 rounded-xl font-semibold text-xs transition-all duration-300 cursor-pointer"
              >
                Add to Cart
              </button>
              <button
                onClick={handleBuyNow}
                className="flex-grow bg-accent hover:bg-accent-dark hover:-translate-y-[3px] hover:shadow-md text-white py-2 rounded-xl font-semibold text-xs transition-all duration-300 cursor-pointer"
              >
                Buy Now
              </button>
            </div>
            <div className="sm:hidden mt-2">
              <button
                onClick={handleAddToCart}
                className="w-full bg-accent hover:bg-accent-dark active:scale-95 text-white py-2 rounded-xl font-bold text-[11px] transition-all duration-300 cursor-pointer"
              >
                Add to Cart
              </button>
            </div>
          </>
        ) : (
          <div className="mt-2 w-full bg-gray-400 text-white py-2 rounded-xl font-bold text-xs text-center select-none cursor-default">
            Stock Out
          </div>
        )}
      </div>
    </div>
  )
}
