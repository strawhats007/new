"use client"

import { useProductStore } from "@/stores/productStore"
import { ProductCard } from "@/components/product/ProductCard"
import Link from "next/link"

interface Props {
  seriesName: string
}

export function SeriesProductGrid({ seriesName }: Props) {
  const products = useProductStore((s) => s.products)
  const filtered = products.filter((p) => p.series === seriesName)

  return (
    <div className="bg-bg-light py-12">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-8 md:px-16">
        <div className="mb-6">
          <Link href="/series" className="text-sm text-accent hover:underline">
            &larr; All Series
          </Link>
        </div>
        <div className="flex gap-8 items-start">
          <div className="hidden lg:block w-48 flex-shrink-0" />
          <div className="flex-1">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
              <h1 className="font-heading font-bold text-2xl text-primary">{seriesName}</h1>
              <p className="text-sm text-text-muted">{filtered.length} products</p>
            </div>
            {filtered.length === 0 ? (
              <div className="text-center py-16 text-text-muted">
                <p className="font-semibold">No products found in this series.</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
                {filtered.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
