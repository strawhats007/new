"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useProductStore } from "@/stores/productStore"
import type { Product } from "@/types/product.types"

const defaultForm = {
  name: "",
  series: "",
  seriesCustom: "",
  price: "",
  oldPrice: "",
  image: "",
  badge: "none",
  badgeCustom: "",
  scale: "1/8 Scale",
  material: "PVC",
  size: "",
  description: "",
  category: "Action Figures",
  inStock: true,
  stock: "50",
}

interface Props {
  open: boolean
  onClose: () => void
  editProduct?: Product | null
}

const scaleOptions = ["1/4 Scale", "1/7 Scale", "1/8 Scale", "Chibi/SD"]
const categoryOptions = [
  { value: "all", label: "All Figures" },
  { value: "Action Figures", label: "Action Figures" },
  { value: "Nendoroids", label: "Nendoroids" },
  { value: "Figma", label: "Figma" },
  { value: "Statues/PVC", label: "Statues/PVC" },
]
const seriesOptions = [
  "One Piece", "Naruto", "Demon Slayer", "Dragon Ball Z",
  "Jujutsu Kaisen", "Attack on Titan", "My Hero Academia",
]
const badgeOptions = [
  { value: "none", label: "None" },
  { value: "NEW", label: "NEW" },
  { value: "HOT", label: "HOT" },
  { value: "PRE-ORDER", label: "PRE-ORDER" },
  { value: "custom", label: "Custom (e.g. -20%)" },
]
const materialOptions = ["PVC", "ABS", "PVC & ABS", "Resin", "Metal", "Other"]

function formFromProduct(p: Product) {
  const badge = (p.badge && ["NEW", "HOT", "PRE-ORDER"].includes(p.badge))
    ? p.badge
    : p.badge
    ? "custom"
    : "none"
  return {
    name: p.name,
    series: seriesOptions.includes(p.series) ? p.series : "custom",
    seriesCustom: seriesOptions.includes(p.series) ? "" : p.series,
    price: String(p.price),
    oldPrice: p.oldPrice ? String(p.oldPrice) : "",
    image: p.image,
    badge,
    badgeCustom: badge === "custom" ? p.badge || "" : "",
    scale: p.scale,
    material: p.material,
    size: p.size,
    description: p.description,
    category: p.category,
    inStock: p.inStock,
    stock: String(p.stock),
  }
}

export function AddProductModal({ open, onClose, editProduct }: Props) {
  const addProduct = useProductStore((s) => s.addProduct)
  const updateProduct = useProductStore((s) => s.updateProduct)
  const [form, setForm] = useState(editProduct ? formFromProduct(editProduct) : defaultForm)

  function update(field: string, value: string | boolean) {
    setForm((f) => ({ ...f, [field]: value }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const resolvedSeries = form.series === "custom" ? form.seriesCustom : form.series
    const resolvedBadge = form.badge === "none" ? undefined : form.badge === "custom" ? (form.badgeCustom || undefined) : form.badge
    const data = {
      name: form.name,
      series: resolvedSeries,
      price: Number(form.price),
      oldPrice: form.oldPrice ? Number(form.oldPrice) : undefined,
      image: form.image || "/placeholder.svg",
      badge: resolvedBadge,
      scale: form.scale,
      material: form.material,
      size: form.size,
      description: form.description,
      stock: Number(form.stock),
      inStock: form.inStock,
      category: form.category,
    }
    if (editProduct) {
      updateProduct(editProduct.id, data)
    } else {
      addProduct({ id: "", ...data })
    }
    setForm(defaultForm)
    onClose()
  }

  const isEditing = !!editProduct

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 z-50"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-4 sm:inset-auto sm:top-10 sm:left-1/2 sm:-translate-x-1/2 sm:w-full sm:max-w-2xl z-50 bg-white rounded-2xl shadow-2xl overflow-y-auto max-h-[90vh]"
          >
            <div className="p-6 border-b border-gray-100 flex items-center justify-between sticky top-0 bg-white z-10">
              <h2 className="font-heading font-bold text-xl text-primary">{isEditing ? "Edit Product" : "Add Product"}</h2>
              <button onClick={onClose} className="text-gray-400 hover:text-accent p-1 cursor-pointer">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              {/* ===== Shop Section ===== */}
              <div>
                <div className="flex items-center gap-2 mb-4 pb-2 border-b border-gray-100">
                  <div className="w-7 h-7 rounded-lg bg-accent/10 flex items-center justify-center">
                    <svg className="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                    </svg>
                  </div>
                  <h3 className="font-heading font-bold text-sm text-primary uppercase tracking-wider">Shop Section</h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium mb-1.5 text-primary">Subcategory *</label>
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                      {categoryOptions.map((cat) => {
                        const isAll = cat.value === "all"
                        return (
                          <button
                            key={cat.value}
                            type="button"
                            onClick={() => update("category", isAll ? "Action Figures" : cat.value)}
                            className={`px-3 py-2.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                              form.category === cat.value || (isAll && form.category === "Action Figures")
                                ? "bg-accent text-white shadow-sm"
                                : "bg-gray-50 text-gray-600 hover:bg-gray-100 border border-gray-200"
                            }`}
                          >
                            {cat.label}
                          </button>
                        )
                      })}
                    </div>
                  </div>
                </div>
              </div>

              {/* ===== Series Section ===== */}
              <div>
                <div className="flex items-center gap-2 mb-4 pb-2 border-b border-gray-100">
                  <div className="w-7 h-7 rounded-lg bg-accent/10 flex items-center justify-center">
                    <svg className="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                    </svg>
                  </div>
                  <h3 className="font-heading font-bold text-sm text-primary uppercase tracking-wider">Series Section</h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium mb-1.5 text-primary">Series *</label>
                    <div className="flex flex-wrap gap-2 mb-2">
                      {seriesOptions.map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => update("series", s)}
                          className={`px-3 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                            form.series === s
                              ? "bg-accent text-white shadow-sm"
                              : "bg-gray-50 text-gray-600 hover:bg-gray-100 border border-gray-200"
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                      <button
                        type="button"
                        onClick={() => update("series", "custom")}
                        className={`px-3 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                          form.series === "custom"
                            ? "bg-accent text-white shadow-sm"
                            : "bg-gray-50 text-gray-600 hover:bg-gray-100 border border-gray-200"
                        }`}
                      >
                        Other
                      </button>
                    </div>
                    {form.series === "custom" && (
                      <input
                        required
                        value={form.seriesCustom}
                        onChange={(e) => update("seriesCustom", e.target.value)}
                        placeholder="Enter series name..."
                        className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent/30"
                      />
                    )}
                  </div>
                </div>
              </div>

              {/* ===== New Arrivals Section ===== */}
              <div>
                <div className="flex items-center gap-2 mb-4 pb-2 border-b border-gray-100">
                  <div className="w-7 h-7 rounded-lg bg-accent/10 flex items-center justify-center">
                    <svg className="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                    </svg>
                  </div>
                  <h3 className="font-heading font-bold text-sm text-primary uppercase tracking-wider">New Arrivals / Badge</h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <div className="flex flex-wrap gap-2">
                      {badgeOptions.map((b) => (
                        <button
                          key={b.value}
                          type="button"
                          onClick={() => update("badge", b.value)}
                          className={`px-3 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                            form.badge === b.value
                              ? "bg-accent text-white shadow-sm"
                              : "bg-gray-50 text-gray-600 hover:bg-gray-100 border border-gray-200"
                          }`}
                        >
                          {b.label}
                        </button>
                      ))}
                    </div>
                    {form.badge === "custom" && (
                      <input
                        value={form.badgeCustom}
                        onChange={(e) => update("badgeCustom", e.target.value)}
                        placeholder="e.g. -20%"
                        className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent/30 mt-2"
                      />
                    )}
                    {form.badge !== "none" && form.badge !== "custom" && (
                      <div className="mt-2">
                        <span className={`inline-block text-xs font-bold px-3 py-1 rounded-full ${
                          form.badge === "PRE-ORDER" ? "bg-purple-100 text-purple-700" : "bg-accent/10 text-accent"
                        }`}>
                          {form.badge}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* ===== Product Details Section ===== */}
              <div>
                <div className="flex items-center gap-2 mb-4 pb-2 border-b border-gray-100">
                  <div className="w-7 h-7 rounded-lg bg-accent/10 flex items-center justify-center">
                    <svg className="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                    </svg>
                  </div>
                  <h3 className="font-heading font-bold text-sm text-primary uppercase tracking-wider">Product Details</h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium mb-1">Name *</label>
                    <input required value={form.name} onChange={(e) => update("name", e.target.value)}
                      className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent/30" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Price (৳) *</label>
                    <input required type="number" min="0" value={form.price} onChange={(e) => update("price", e.target.value)}
                      className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent/30" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Old Price (৳)</label>
                    <input type="number" min="0" value={form.oldPrice} onChange={(e) => update("oldPrice", e.target.value)}
                      className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent/30" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Scale</label>
                    <select value={form.scale} onChange={(e) => update("scale", e.target.value)}
                      className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent/30">
                      {scaleOptions.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Material</label>
                    <select value={form.material} onChange={(e) => update("material", e.target.value)}
                      className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent/30">
                      {materialOptions.map((m) => <option key={m} value={m}>{m}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Size (e.g. 20cm)</label>
                    <input value={form.size} onChange={(e) => update("size", e.target.value)}
                      className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent/30" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Image URL</label>
                    <input value={form.image} onChange={(e) => update("image", e.target.value)}
                      className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent/30"
                      placeholder="/images/product.png" />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium mb-1">Description</label>
                    <textarea value={form.description} onChange={(e) => update("description", e.target.value)} rows={3}
                      className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent/30 resize-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Stock Quantity</label>
                    <input type="number" min="0" value={form.stock} onChange={(e) => update("stock", e.target.value)}
                      className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent/30" />
                  </div>
                  <div className="flex items-center gap-2">
                    <input type="checkbox" id="inStock" checked={form.inStock}
                      onChange={(e) => update("inStock", e.target.checked)}
                      className="w-5 h-5 accent-accent cursor-pointer" />
                    <label htmlFor="inStock" className="text-sm font-medium cursor-pointer">In Stock</label>
                  </div>
                </div>
              </div>

              <div className="flex gap-3 pt-4 border-t border-gray-100">
                <button type="button" onClick={onClose}
                  className="flex-1 border-2 border-gray-200 hover:bg-gray-50 text-primary py-3 rounded-xl font-semibold transition-all cursor-pointer">
                  Cancel
                </button>
                <button type="submit"
                  className="flex-1 bg-accent hover:bg-accent-dark text-white py-3 rounded-xl font-semibold transition-all cursor-pointer">
                  {isEditing ? "Save Changes" : "Add Product"}
                </button>
              </div>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
