"use client"

import { useState, useMemo } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { useProductStore } from "@/stores/productStore"
import { ProductCard } from "@/components/product/ProductCard"
import { MobileFilterSheet } from "@/components/shop/MobileFilterSheet"

const sortOptions = [
  { label: "Popular", value: "popular" },
  { label: "Newest", value: "newest" },
  { label: "Price: Low to High", value: "price_asc" },
  { label: "Price: High to Low", value: "price_desc" },
]

export function ShopContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [sortOpen, setSortOpen] = useState(false)
  const [selectedSort, setSelectedSort] = useState("Popular")

  const products = useProductStore((s) => s.products)
  const category = searchParams.get("category") || "all"
  const badge = searchParams.get("badge") || searchParams.get("tag") || ""
  const series = searchParams.get("series") || ""
  const searchQuery = searchParams.get("search") || ""
  const scaleParam = searchParams.get("scale") || ""
  const inStockParam = searchParams.get("inStock")
  const preorderParam = searchParams.get("preorder")
  const minPrice = searchParams.get("minPrice")
  const maxPrice = searchParams.get("maxPrice")

  const filtered = useMemo(() => {
    const scales = scaleParam ? scaleParam.split(",") : []
    return products.filter((p) => {
      if (category && category !== "all" && p.category !== category) return false
      if (badge) {
        const b = badge.toLowerCase()
        if (b === "discount") {
          if (!p.badge || !p.badge.includes("%")) return false
        } else if (b === "upcoming") {
          if (p.badge?.toLowerCase() !== "pre-order") return false
        } else {
          if (p.badge?.toLowerCase() !== b) return false
        }
      }
      if (series && p.series !== series) return false
      if (scales.length > 0 && p.scale && !scales.includes(p.scale)) return false
      if (inStockParam === "true" && !p.inStock) return false
      if (preorderParam === "true" && p.badge?.toLowerCase() !== "pre-order") return false
      if (minPrice && p.price < Number(minPrice)) return false
      if (maxPrice && p.price > Number(maxPrice)) return false
      if (searchQuery) {
        const q = searchQuery.toLowerCase()
        const matchesName = p.name.toLowerCase().includes(q)
        const matchesSeries = p.series.toLowerCase().includes(q)
        const matchesCategory = p.category.toLowerCase().includes(q)
        if (!matchesName && !matchesSeries && !matchesCategory) return false
      }
      return true
    })
  }, [products, category, badge, series, searchQuery, scaleParam, inStockParam, preorderParam, minPrice, maxPrice])

  function handleSort(value: string, label: string) {
    setSelectedSort(label)
    setSortOpen(false)
    const params = new URLSearchParams(searchParams.toString())
    if (value === "popular") {
      params.delete("sort")
    } else {
      params.set("sort", value)
    }
    const qs = params.toString()
    router.push(qs ? `/shop?${qs}` : "/shop")
  }

  return (
    <div className="flex-1">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <h2 className="font-heading font-bold text-2xl text-primary">
          {searchQuery
            ? `Search Results for "${searchQuery}"`
            : series || badge
              ? series
                ? series
                : badge.charAt(0).toUpperCase() + badge.slice(1)
              : category === "all"
                ? "All Products"
                : category}
        </h2>
        <div className="flex items-center gap-2 sm:gap-4 w-full sm:w-auto">
          <MobileFilterSheet />
          <div className="flex items-center gap-2 flex-grow sm:flex-grow-0 w-full sm:w-auto relative">
            <span className="hidden sm:inline text-sm text-gray-500 whitespace-nowrap">Sort by:</span>
            <div className="relative group inline-block text-left flex-grow sm:flex-grow-0 w-full sm:w-48">
              <button
                type="button"
                onClick={() => setSortOpen(!sortOpen)}
                className="w-full bg-white text-gray-700 group-hover:bg-accent group-hover:text-white border border-gray-200 rounded-[12px] px-4 py-2.5 sm:py-2 text-sm flex items-center justify-between focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent cursor-pointer transition-all duration-300"
              >
                <span id="selectedSortOption">{selectedSort}</span>
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {sortOpen && (
                <div className="absolute right-0 top-full pt-2 w-full z-50">
                  <div className="bg-white border border-gray-100 rounded-[12px] shadow-lg overflow-hidden">
                    <div className="p-1.5 space-y-0.5">
                      {sortOptions.map((opt) => (
                        <div
                          key={opt.value}
                          onClick={() => handleSort(opt.value, opt.label)}
                          className="px-4 py-2 text-sm text-gray-700 cursor-pointer rounded-[8px] transition-all duration-200 hover:bg-accent hover:text-white"
                        >
                          {opt.label}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16 text-text-muted">
          <p className="font-semibold">No products found</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center mt-10">
            <button className="bg-white hover:bg-gray-50 text-primary border-2 border-gray-200 px-10 py-4 rounded-full font-semibold transition-all hover:border-accent hover:text-accent cursor-pointer">
              Load More Products
            </button>
          </div>
        </>
      )}
    </div>
  )
}
