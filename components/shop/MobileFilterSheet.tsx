"use client"

import { useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { useProductStore } from "@/stores/productStore"
import { motion, AnimatePresence } from "framer-motion"

const categories = [
  { key: "all", label: "All Figures" },
  { key: "Action Figures", label: "Action Figures" },
  { key: "Nendoroids", label: "Nendoroids" },
  { key: "Figma", label: "Figma" },
  { key: "Statues/PVC", label: "Statues/PVC" },
]

const scales = ["1/4 Scale", "1/7 Scale", "1/8 Scale", "Chibi/SD"]

export function MobileFilterSheet() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [open, setOpen] = useState(false)
  const products = useProductStore((s) => s.products)

  const [selectedCategory, setSelectedCategory] = useState(searchParams.get("category") || "all")
  const [selectedScales, setSelectedScales] = useState<Set<string>>(new Set((searchParams.get("scale") || "").split(",").filter(Boolean)))
  const [stockChecked, setStockChecked] = useState(searchParams.get("inStock") === "true")
  const [preorderChecked, setPreorderChecked] = useState(searchParams.get("preorder") === "true")
  const [minPrice, setMinPrice] = useState(searchParams.get("minPrice") || "")
  const [maxPrice, setMaxPrice] = useState(searchParams.get("maxPrice") || "")

  function toggleScale(scale: string) {
    setSelectedScales((prev) => {
      const next = new Set(prev)
      if (next.has(scale)) next.delete(scale)
      else next.add(scale)
      return next
    })
  }

  function applyFilters() {
    const params = new URLSearchParams()
    if (selectedCategory !== "all") params.set("category", selectedCategory)
    const joined = Array.from(selectedScales).join(",")
    if (joined) params.set("scale", joined)
    if (stockChecked) params.set("inStock", "true")
    if (preorderChecked) params.set("preorder", "true")
    if (minPrice) params.set("minPrice", minPrice)
    if (maxPrice) params.set("maxPrice", maxPrice)
    const qs = params.toString()
    router.push(qs ? `/shop?${qs}` : "/shop")
    setOpen(false)
  }

  function resetFilters() {
    setSelectedCategory("all")
    setSelectedScales(new Set())
    setStockChecked(false)
    setPreorderChecked(false)
    setMinPrice("")
    setMaxPrice("")
    router.push("/shop")
    setOpen(false)
  }

  return (
    <>
      <button
        onClick={() => {
          setSelectedCategory(searchParams.get("category") || "all")
          setSelectedScales(new Set((searchParams.get("scale") || "").split(",").filter(Boolean)))
          setStockChecked(searchParams.get("inStock") === "true")
          setPreorderChecked(searchParams.get("preorder") === "true")
          setMinPrice(searchParams.get("minPrice") || "")
          setMaxPrice(searchParams.get("maxPrice") || "")
          setOpen(true)
        }}
        className="lg:hidden flex items-center justify-center gap-2 bg-white hover:bg-gray-50 border border-gray-200 text-gray-700 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all cursor-pointer shadow-sm active:scale-95"
      >
        <svg className="w-4 h-4 text-accent" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 4h18M3 12h18M3 20h18M7 2v4M17 10v4M11 18v4" />
        </svg>
        <span>Filter</span>
      </button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/40 z-[60] lg:hidden"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed bottom-0 left-0 right-0 z-[70] bg-white rounded-t-2xl shadow-2xl max-h-[80vh] overflow-y-auto lg:hidden"
            >
              <div className="p-4 border-b border-gray-100 flex items-center justify-between sticky top-0 bg-white">
                <h3 className="font-heading font-bold text-lg text-primary">Filters</h3>
                <button onClick={() => setOpen(false)} className="text-gray-400 hover:text-accent p-1 cursor-pointer">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="p-4 space-y-6">
                {/* Category */}
                <div>
                  <h4 className="font-heading font-bold text-primary text-base mb-3">Category</h4>
                  <div className="space-y-1">
                    {categories.map((cat) => {
                      const isActive = selectedCategory === cat.key
                      const count = cat.key === "all" ? products.length : products.filter((p) => p.category === cat.key).length
                      return (
                        <button
                          key={cat.key}
                          onClick={() => setSelectedCategory(cat.key)}
                          className={`w-full flex items-center justify-between p-3 rounded-lg cursor-pointer transition-all ${
                            isActive ? "bg-accent/10 text-accent font-bold" : "text-gray-700 hover:bg-gray-50"
                          }`}
                        >
                          <span className="text-sm">{cat.label}</span>
                          <span className={`text-xs px-2 py-1 rounded ${isActive ? "text-accent bg-accent/20" : "text-gray-400 bg-gray-100"}`}>
                            {count}
                          </span>
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* Price Range */}
                <div>
                  <h4 className="font-heading font-bold text-primary text-base mb-3">Price Range</h4>
                  <div className="flex items-center gap-2">
                    <input
                      type="number" min="0" value={minPrice}
                      onChange={(e) => setMinPrice(e.target.value)}
                      placeholder="Min"
                      className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent/30"
                    />
                    <span className="text-gray-400">—</span>
                    <input
                      type="number" min="0" value={maxPrice}
                      onChange={(e) => setMaxPrice(e.target.value)}
                      placeholder="Max"
                      className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent/30"
                    />
                  </div>
                </div>

                {/* Scale */}
                <div>
                  <h4 className="font-heading font-bold text-primary text-base mb-3">Scale</h4>
                  <div className="space-y-2">
                    {scales.map((scale) => (
                      <label key={scale} className="flex items-center gap-3 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={selectedScales.has(scale)}
                          onChange={() => toggleScale(scale)}
                          className="w-5 h-5 accent-accent cursor-pointer"
                        />
                        <span className="text-sm text-gray-700">{scale}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Availability */}
                <div>
                  <h4 className="font-heading font-bold text-primary text-base mb-3">Availability</h4>
                  <div className="space-y-2">
                    <label className="flex items-center gap-3 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={stockChecked}
                        onChange={(e) => setStockChecked(e.target.checked)}
                        className="w-5 h-5 accent-accent cursor-pointer"
                      />
                      <span className="text-sm text-gray-700">In Stock</span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={preorderChecked}
                        onChange={(e) => setPreorderChecked(e.target.checked)}
                        className="w-5 h-5 accent-accent cursor-pointer"
                      />
                      <span className="text-sm text-gray-700">Pre-order</span>
                    </label>
                  </div>
                </div>
              </div>

              <div className="p-4 border-t border-gray-100 flex gap-3 sticky bottom-0 bg-white">
                <button
                  onClick={resetFilters}
                  className="flex-1 border-2 border-gray-200 hover:bg-gray-50 text-primary py-3 rounded-xl font-semibold transition-all cursor-pointer"
                >
                  Reset
                </button>
                <button
                  onClick={applyFilters}
                  className="flex-1 bg-accent hover:bg-accent-dark text-white py-3 rounded-xl font-semibold transition-all cursor-pointer"
                >
                  Apply
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
