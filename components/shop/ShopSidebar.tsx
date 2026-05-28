"use client"

import { useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { useProductStore } from "@/stores/productStore"

const categories = [
  { key: "all", label: "All Figures" },
  { key: "Action Figures", label: "Action Figures" },
  { key: "Nendoroids", label: "Nendoroids" },
  { key: "Figma", label: "Figma" },
  { key: "Statues/PVC", label: "Statues/PVC" },
]

const scales = ["1/4 Scale", "1/7 Scale", "1/8 Scale", "Chibi/SD"]

function setParam(searchParams: URLSearchParams, key: string, value: string | null) {
  const params = new URLSearchParams(searchParams.toString())
  if (value === null || value === "" || value === "all") {
    params.delete(key)
  } else {
    params.set(key, value)
  }
  return params
}

export function ShopSidebar() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const products = useProductStore((s) => s.products)
  const activeCategory = searchParams.get("category") || "all"
  const activeScales = (searchParams.get("scale") || "").split(",").filter(Boolean)
  const activeInStock = searchParams.get("inStock") === "true"
  const activePreorder = searchParams.get("preorder") === "true"
  const activeMinPrice = searchParams.get("minPrice") || ""
  const activeMaxPrice = searchParams.get("maxPrice") || ""
  const [minPrice, setMinPrice] = useState(activeMinPrice)
  const [maxPrice, setMaxPrice] = useState(activeMaxPrice)

  function navigate(params: URLSearchParams) {
    const qs = params.toString()
    router.push(qs ? `/shop?${qs}` : "/shop")
  }

  function setCategory(cat: string) {
    navigate(setParam(searchParams, "category", cat === "all" ? null : cat))
  }

  function toggleScale(scale: string) {
    const current = new Set(activeScales)
    if (current.has(scale)) {
      current.delete(scale)
    } else {
      current.add(scale)
    }
    const joined = Array.from(current).join(",")
    navigate(setParam(searchParams, "scale", joined || null))
  }

  function toggleInStock() {
    navigate(setParam(searchParams, "inStock", activeInStock ? null : "true"))
  }

  function togglePreorder() {
    navigate(setParam(searchParams, "preorder", activePreorder ? null : "true"))
  }

  function applyPrice() {
    const params = new URLSearchParams(searchParams.toString())
    if (minPrice) { params.set("minPrice", minPrice) } else { params.delete("minPrice") }
    if (maxPrice) { params.set("maxPrice", maxPrice) } else { params.delete("maxPrice") }
    navigate(params)
  }

  function getCount(category: string) {
    if (category === "all") return products.length
    return products.filter((p) => p.category === category).length
  }

  return (
    <aside className="hidden lg:block w-48 flex-shrink-0 sticky top-[90px] self-start">
      <div className="bg-white rounded-2xl p-6 shadow-sm space-y-6">
        {/* Category */}
        <div>
          <h3 className="font-heading font-bold text-primary text-lg mb-4">Category</h3>
          <div className="space-y-2">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.key
              return (
                <button
                  key={cat.key}
                  onClick={() => setCategory(cat.key)}
                  className={`w-full flex items-center justify-between p-2 rounded-lg cursor-pointer transition-all duration-200 ${
                    isActive
                      ? "bg-accent/10 text-accent font-bold"
                      : "text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  <span className="text-sm">{cat.label}</span>
                  <span
                    className={`text-xs px-2 py-1 rounded ${
                      isActive
                        ? "text-accent bg-accent/20"
                        : "text-gray-400 bg-gray-100"
                    }`}
                  >
                    {getCount(cat.key)}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Price Range */}
        <div>
          <h3 className="font-heading font-bold text-primary text-lg mb-4">Price Range</h3>
          <div className="flex items-center gap-2">
            <input
              type="number"
              min="0"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              placeholder="Min"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-accent/30"
            />
            <span className="text-gray-400 text-xs">—</span>
            <input
              type="number"
              min="0"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              placeholder="Max"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-accent/30"
            />
          </div>
          <button
            onClick={applyPrice}
            className="w-full mt-2 bg-accent/10 hover:bg-accent/20 text-accent text-xs font-bold py-2 rounded-lg transition-all cursor-pointer"
          >
            Apply
          </button>
        </div>

        {/* Scale */}
        <div>
          <h3 className="font-heading font-bold text-primary text-lg mb-4">Scale</h3>
          <div className="space-y-2">
            {scales.map((scale) => (
              <label key={scale} className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={activeScales.includes(scale)}
                  onChange={() => toggleScale(scale)}
                  className="w-4 h-4 accent-accent cursor-pointer"
                />
                <span className="text-sm text-gray-700">{scale}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Availability */}
        <div>
          <h3 className="font-heading font-bold text-primary text-lg mb-4">Availability</h3>
          <div className="space-y-2">
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={activeInStock}
                onChange={toggleInStock}
                className="w-4 h-4 accent-accent cursor-pointer"
              />
              <span className="text-sm text-gray-700">In Stock</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={activePreorder}
                onChange={togglePreorder}
                className="w-4 h-4 accent-accent cursor-pointer"
              />
              <span className="text-sm text-gray-700">Pre-order</span>
            </label>
          </div>
        </div>

        <button
          onClick={() => router.push("/shop")}
          className="w-full border-2 border-gray-200 hover:bg-gray-50 text-primary py-3 rounded-xl font-semibold transition-all cursor-pointer"
        >
          Reset Filters
        </button>
      </div>
    </aside>
  )
}
