"use client"

import Link from "next/link"
import { useProductStore } from "@/stores/productStore"
import { ProductCard } from "@/components/product/ProductCard"

export function FeaturedProducts() {
  const products = useProductStore((s) => s.products)

  const featured = products.slice(0, 8)

  return (
    <section className="py-16">
      <div className="mx-auto max-w-[1600px] px-6 md:px-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-heading text-2xl md:text-3xl font-bold">Featured Products</h2>
          <Link
            href="/shop"
            className="text-accent hover:text-accent-dark font-semibold text-sm transition-colors"
          >
            View All →
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="text-center mt-10">
          <Link
            href="/shop"
            className="inline-block bg-white hover:bg-gray-50 text-primary border-2 border-gray-200 px-10 py-4 rounded-full font-semibold transition-all hover:border-accent hover:text-accent"
          >
            Load More Products
          </Link>
        </div>
      </div>
    </section>
  )
}
