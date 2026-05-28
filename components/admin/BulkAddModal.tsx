"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useProductStore } from "@/stores/productStore"

interface ProductEntry {
  key: number
  name: string
  series: string
  category: string
  price: string
  oldPrice: string
  image: string
  badge: string
  scale: string
  material: string
  size: string
  description: string
  stock: string
  inStock: boolean
}

interface Props {
  open: boolean
  onClose: () => void
}

const scaleOptions = ["1/4 Scale", "1/7 Scale", "1/8 Scale", "Chibi/SD"]
const categoryOptions = ["Action Figures", "Nendoroids", "Figma", "Statues/PVC"]
const seriesOptions = [
  "One Piece", "Naruto", "Demon Slayer", "Dragon Ball Z",
  "Jujutsu Kaisen", "Attack on Titan", "My Hero Academia",
]
const materialOptions = ["PVC", "ABS", "PVC & ABS", "Resin", "Metal", "Other"]

const emptyEntry = (key: number): ProductEntry => ({
  key,
  name: "",
  series: "",
  category: "Action Figures",
  price: "",
  oldPrice: "",
  image: "",
  badge: "",
  scale: "1/8 Scale",
  material: "PVC",
  size: "",
  description: "",
  stock: "50",
  inStock: true,
})

export function BulkAddModal({ open, onClose }: Props) {
  const bulkAddProducts = useProductStore((s) => s.bulkAddProducts)
  const [entries, setEntries] = useState<ProductEntry[]>([emptyEntry(0)])
  const [nextKey, setNextKey] = useState(1)
  const [success, setSuccess] = useState(0)

  function updateEntry(key: number, field: string, value: string | boolean) {
    setEntries((prev) => prev.map((e) => (e.key === key ? { ...e, [field]: value } : e)))
  }

  function addEntry() {
    setEntries((prev) => [...prev, emptyEntry(nextKey)])
    setNextKey((k) => k + 1)
  }

  function removeEntry(key: number) {
    setEntries((prev) => prev.filter((e) => e.key !== key))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSuccess(0)

    const valid = entries.filter((e) => e.name.trim() && e.series.trim() && e.price)
    if (valid.length === 0) return

    const mapped = valid.map((e) => ({
      id: "",
      name: e.name,
      series: e.series,
      price: Number(e.price),
      oldPrice: e.oldPrice ? Number(e.oldPrice) : undefined,
      image: e.image || "/placeholder.svg",
      badge: e.badge || undefined,
      scale: e.scale,
      material: e.material,
      size: e.size,
      description: e.description,
      stock: Number(e.stock),
      inStock: e.inStock,
      category: e.category,
    }))

    bulkAddProducts(mapped)
    setSuccess(mapped.length)
    setEntries([emptyEntry(0)])
    setNextKey(1)
  }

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
            className="fixed inset-4 sm:inset-auto sm:top-10 sm:left-1/2 sm:-translate-x-1/2 sm:w-full sm:max-w-3xl z-50 bg-white rounded-2xl shadow-2xl overflow-y-auto max-h-[90vh]"
          >
            <div className="p-6 border-b border-gray-100 flex items-center justify-between sticky top-0 bg-white z-10">
              <h2 className="font-heading font-bold text-xl text-primary">Bulk Add Products</h2>
              <button onClick={onClose} className="text-gray-400 hover:text-accent p-1 cursor-pointer">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <p className="text-sm text-text-muted">
                Fill in the form below for each product. Click <strong>&quot;Add Another Product&quot;</strong> to add more entries, then submit all at once.
              </p>

              {success > 0 && (
                <p className="text-sm text-green-600 bg-green-50 px-4 py-3 rounded-xl font-semibold">
                  Successfully added {success} product{success > 1 ? "s" : ""}!
                </p>
              )}

              {entries.map((entry, idx) => (
                <div
                  key={entry.key}
                  className="bg-gray-50 rounded-xl p-4 sm:p-5 border border-gray-200 space-y-3 relative"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-text-muted uppercase tracking-wider">
                      Product #{idx + 1}
                    </span>
                    {entries.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeEntry(entry.key)}
                        className="text-xs text-red-500 hover:text-red-700 font-semibold cursor-pointer"
                      >
                        Remove
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="sm:col-span-3">
                      <label className="block text-xs font-medium mb-1">Name *</label>
                      <input
                        required
                        value={entry.name}
                        onChange={(e) => updateEntry(entry.key, "name", e.target.value)}
                        className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent/30"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1">Series *</label>
                      <select
                        required
                        value={entry.series}
                        onChange={(e) => updateEntry(entry.key, "series", e.target.value)}
                        className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent/30"
                      >
                        <option value="">Select series</option>
                        {seriesOptions.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1">Category *</label>
                      <select
                        required
                        value={entry.category}
                        onChange={(e) => updateEntry(entry.key, "category", e.target.value)}
                        className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent/30"
                      >
                        {categoryOptions.map((c) => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1">Price (৳) *</label>
                      <input
                        required
                        type="number"
                        min="0"
                        value={entry.price}
                        onChange={(e) => updateEntry(entry.key, "price", e.target.value)}
                        className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent/30"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1">Old Price</label>
                      <input
                        type="number"
                        min="0"
                        value={entry.oldPrice}
                        onChange={(e) => updateEntry(entry.key, "oldPrice", e.target.value)}
                        className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent/30"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1">Scale</label>
                      <select
                        value={entry.scale}
                        onChange={(e) => updateEntry(entry.key, "scale", e.target.value)}
                        className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent/30"
                      >
                        {scaleOptions.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1">Material</label>
                      <select
                        value={entry.material}
                        onChange={(e) => updateEntry(entry.key, "material", e.target.value)}
                        className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent/30"
                      >
                        {materialOptions.map((m) => <option key={m} value={m}>{m}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1">Size</label>
                      <input
                        value={entry.size}
                        onChange={(e) => updateEntry(entry.key, "size", e.target.value)}
                        className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent/30"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1">Badge</label>
                      <input
                        value={entry.badge}
                        onChange={(e) => updateEntry(entry.key, "badge", e.target.value)}
                        placeholder="NEW, -20%, HOT"
                        className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent/30"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1">Image URL</label>
                      <input
                        value={entry.image}
                        onChange={(e) => updateEntry(entry.key, "image", e.target.value)}
                        placeholder="/images/product.png"
                        className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent/30"
                      />
                    </div>
                    <div className="sm:col-span-3">
                      <label className="block text-xs font-medium mb-1">Description</label>
                      <textarea
                        value={entry.description}
                        onChange={(e) => updateEntry(entry.key, "description", e.target.value)}
                        rows={2}
                        className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent/30 resize-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1">Stock Qty</label>
                      <input
                        type="number"
                        min="0"
                        value={entry.stock}
                        onChange={(e) => updateEntry(entry.key, "stock", e.target.value)}
                        className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent/30"
                      />
                    </div>
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        id={`stock-${entry.key}`}
                        checked={entry.inStock}
                        onChange={(e) => updateEntry(entry.key, "inStock", e.target.checked)}
                        className="w-4 h-4 accent-accent cursor-pointer"
                      />
                      <label htmlFor={`stock-${entry.key}`} className="text-xs font-medium cursor-pointer">In Stock</label>
                    </div>
                  </div>
                </div>
              ))}

              <button
                type="button"
                onClick={addEntry}
                className="w-full border-2 border-dashed border-gray-300 hover:border-accent hover:bg-accent/5 text-gray-500 hover:text-accent py-3 rounded-xl font-semibold text-sm transition-all cursor-pointer"
              >
                + Add Another Product
              </button>

              <div className="flex gap-3 pt-4 border-t border-gray-100">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 border-2 border-gray-200 hover:bg-gray-50 text-primary py-3 rounded-xl font-semibold transition-all cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!entries.some((e) => e.name.trim() && e.series.trim() && e.price)}
                  className="flex-1 bg-accent hover:bg-accent-dark disabled:bg-gray-300 disabled:cursor-not-allowed text-white py-3 rounded-xl font-semibold transition-all cursor-pointer"
                >
                  Import {entries.filter((e) => e.name.trim() && e.series.trim() && e.price).length} Product{entries.filter((e) => e.name.trim() && e.series.trim() && e.price).length !== 1 ? "s" : ""}
                </button>
              </div>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
