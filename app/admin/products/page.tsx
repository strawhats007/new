"use client"

import { Suspense } from "react"
import Image from "next/image"
import { useState, useMemo, useRef, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { useProductStore } from "@/stores/productStore"
import { AddProductModal } from "@/components/admin/AddProductModal"
import { BulkAddModal } from "@/components/admin/BulkAddModal"
import type { Product } from "@/types/product.types"

function CustomDropdown({
  value,
  onChange,
  options,
  placeholder,
}: {
  value: string
  onChange: (v: string) => void
  options: { value: string; label: string }[]
  placeholder: string
}) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener("mousedown", handleClick)
    return () => document.removeEventListener("mousedown", handleClick)
  }, [])

  const selected = options.find((o) => o.value === value)

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between bg-white border border-accent text-xs font-bold text-gray-700 hover:bg-gray-50/50 px-4 py-3 transition-all cursor-pointer select-none"
        style={{ borderRadius: 12 }}
      >
        <span>{selected ? selected.label : placeholder}</span>
        <svg
          className={`w-4 h-4 text-accent transition-transform duration-300 ${open ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {open && (
        <div
          className="absolute left-0 right-0 mt-2 bg-white border border-gray-100 shadow-xl z-[999] overflow-hidden"
          style={{ borderRadius: 12 }}
        >
          <div className="p-1.5 space-y-1">
            {options.map((opt) => (
              <div
                key={opt.value}
                onClick={() => { onChange(opt.value); setOpen(false) }}
                className="px-4 py-2.5 text-xs font-semibold text-gray-700 cursor-pointer select-none transition-colors hover:bg-accent/5"
                style={{ borderRadius: 8 }}
              >
                {opt.label}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default function AdminProductsPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center text-gray-400 font-semibold">Loading...</div>}>
      <ProductsContent />
    </Suspense>
  )
}

function ProductsContent() {
  const searchParams = useSearchParams()
  const products = useProductStore((s) => s.products)
  const deleteProduct = useProductStore((s) => s.deleteProduct)
  const toggleStatus = useProductStore((s) => s.toggleStatus)
  const [addOpen, setAddOpen] = useState(false)
  const [editProduct, setEditProduct] = useState<Product | null>(null)
  const [bulkOpen, setBulkOpen] = useState(false)
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null)
  const [search, setSearch] = useState(searchParams.get("q") || "")
  const [categoryFilter, setCategoryFilter] = useState("All")
  const [statusFilter, setStatusFilter] = useState("All")
  const [selected, setSelected] = useState<Set<string>>(new Set())

  const filtered = useMemo(() => {
    return products.filter((p) => {
      if (search && !p.name.toLowerCase().includes(search.toLowerCase())) return false
      if (categoryFilter !== "All" && p.category !== categoryFilter) return false
      if (statusFilter === "in_stock" && !p.inStock) return false
      if (statusFilter === "stock_out" && p.inStock) return false
      return true
    })
  }, [products, search, categoryFilter, statusFilter])

  const allSelected = filtered.length > 0 && filtered.every((p) => selected.has(p.id))

  function toggleSelect(id: string) {
    setSelected((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  function toggleSelectAll() {
    if (allSelected) {
      setSelected(new Set())
    } else {
      setSelected(new Set(filtered.map((p) => p.id)))
    }
  }

  function handleBulkDelete() {
    if (selected.size === 0) return
    selected.forEach((id) => deleteProduct(id))
    setSelected(new Set())
  }

  return (
    <div className="p-6 md:p-10 space-y-8">
      {/* Header Controls */}
      <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-4 w-full md:w-auto">
          {/* Search */}
          <div className="relative w-full md:w-72">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products by name..."
              className="w-full bg-gray-50 border border-gray-100 rounded-xl px-5 py-3 outline-none focus:border-accent focus:bg-white text-xs font-semibold pl-11 transition-all"
            />
            <svg className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 transform -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>

          {/* Category filter */}
          <div className="w-full md:w-48">
            <CustomDropdown
              value={categoryFilter}
              onChange={setCategoryFilter}
              placeholder="All Categories"
              options={[
                { value: "All", label: "All Categories" },
                { value: "Action Figures", label: "Action Figures" },
                { value: "Statues/PVC", label: "Statues/PVC" },
                { value: "Nendoroids", label: "Nendoroids" },
              ]}
            />
          </div>

          {/* Status filter */}
          <div className="w-full md:w-48">
            <CustomDropdown
              value={statusFilter}
              onChange={setStatusFilter}
              placeholder="All Statuses"
              options={[
                { value: "All", label: "All Statuses" },
                { value: "in_stock", label: "In Stock" },
                { value: "stock_out", label: "Stock Out" },
              ]}
            />
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setBulkOpen(true)}
            className="border-2 border-gray-200 hover:bg-gray-50 text-primary px-6 py-3.5 rounded-xl font-bold text-xs transition-all cursor-pointer"
          >
            Bulk Add
          </button>
          <button
            onClick={() => setAddOpen(true)}
            className="bg-accent hover:bg-accent-dark text-white px-6 py-3.5 rounded-xl font-bold transition-all shadow-lg shadow-accent/20 cursor-pointer text-xs flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" />
            </svg>
            Add Product
          </button>
        </div>
      </div>

      <AddProductModal key={editProduct?.id ?? "new"} open={addOpen || !!editProduct} onClose={() => { setAddOpen(false); setEditProduct(null) }} editProduct={editProduct} />
      <BulkAddModal open={bulkOpen} onClose={() => setBulkOpen(false)} />

      {/* Products Table */}
      <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm space-y-6">
        {selected.size > 0 && (
          <div className="flex items-center gap-3 pb-2">
            <span className="text-sm font-semibold text-gray-500">{selected.size} selected</span>
            <button
              onClick={handleBulkDelete}
              className="text-xs font-bold text-red-500 bg-red-50 px-3 py-1.5 rounded-lg hover:bg-red-100 transition-colors cursor-pointer"
            >
              Delete Selected
            </button>
          </div>
        )}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-100 text-gray-400 text-xs font-bold uppercase tracking-wider">
                <th className="pb-5 px-4 w-10">
                  <input
                    type="checkbox"
                    checked={allSelected}
                    onChange={toggleSelectAll}
                    className="rounded border-gray-300 text-accent focus:ring-accent w-4 h-4 cursor-pointer"
                  />
                </th>
                <th className="pb-5 px-4">Product Info</th>
                <th className="pb-5 px-4">Price</th>
                <th className="pb-5 px-4">Stock</th>
                <th className="pb-5 px-4">Category</th>
                <th className="pb-5 px-4">Status</th>
                <th className="pb-5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="text-sm font-medium text-primary divide-y divide-gray-50">
              {filtered.map((p) => {
                const stockPct = Math.min(100, Math.max(0, p.stock))
                let stockBarColor = "bg-emerald-500"
                if (p.stock <= 2) {
                  stockBarColor = "bg-red-500"
                } else if (p.stock <= 10) {
                  stockBarColor = "bg-amber-500"
                }

                return (
                  <tr key={p.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="py-6 px-4">
                      <input
                        type="checkbox"
                        checked={selected.has(p.id)}
                        onChange={() => toggleSelect(p.id)}
                        className="rounded border-gray-300 text-accent focus:ring-accent w-4 h-4 cursor-pointer"
                      />
                    </td>
                    <td className="py-6 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl overflow-hidden bg-gray-100 border border-gray-100 flex-shrink-0 relative">
                          <Image src={p.image} alt={p.name} fill className="object-cover" sizes="48px" />
                        </div>
                        <div className="min-w-0">
                          <h4 className="font-bold text-primary truncate max-w-[200px]" title={p.name}>{p.name}</h4>
                          <span className="text-[10px] text-gray-400 font-semibold block">#ID: {p.id}</span>
                        </div>
                      </div>
                    </td>
                    <td className="py-6 px-4 text-primary font-bold">
                      ৳{p.price.toLocaleString()}
                    </td>
                    <td className="py-6 px-4">
                      <div className="space-y-1 w-full max-w-[150px]">
                        <span className="text-xs font-bold text-gray-700 block">{p.stock} units</span>
                        <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                          <div className={`${stockBarColor} h-2 rounded-full transition-all duration-300`} style={{ width: `${stockPct}%` }} />
                        </div>
                      </div>
                    </td>
                    <td className="py-6 px-4">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-bold bg-gray-50 border border-gray-100 text-gray-500">
                        {p.category || "Figures"}
                      </span>
                    </td>
                    <td className="py-6 px-4">
                      <div className="flex items-center gap-3">
                        <div
                          onClick={() => toggleStatus(p.id)}
                          className={`liquid-switch inline-block select-none ${p.inStock ? "active" : ""}`}
                        >
                          <div className="liquid-switch-knob" />
                        </div>
                        <span className={`status-label text-xs font-extrabold ${p.inStock ? "text-emerald-500" : "text-gray-400"}`}>
                          {p.inStock ? "In Stock" : "Stock Out"}
                        </span>
                      </div>
                    </td>
                    <td className="py-6 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {confirmDelete === p.id ? (
                          <>
                            <span className="text-xs text-gray-400">Sure?</span>
                            <button
                              onClick={() => { deleteProduct(p.id); setConfirmDelete(null); setSelected((prev) => { const n = new Set(prev); n.delete(p.id); return n }) }}
                              className="p-2 text-red-500 hover:bg-red-500/5 rounded-xl transition-all cursor-pointer"
                              title="Confirm Delete"
                            >
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                              </svg>
                            </button>
                            <button
                              onClick={() => setConfirmDelete(null)}
                              className="p-2 text-gray-400 hover:bg-gray-100 rounded-xl transition-all cursor-pointer"
                              title="Cancel"
                            >
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                              </svg>
                            </button>
                          </>
                        ) : (
                          <>
                            <button
                              onClick={() => setEditProduct(p)}
                              className="p-2 text-gray-400 hover:text-accent hover:bg-accent/5 rounded-xl transition-all cursor-pointer"
                              title="Edit Figure"
                            >
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                              </svg>
                            </button>
                            <button
                              onClick={() => setConfirmDelete(p.id)}
                              className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-500/5 rounded-xl transition-all cursor-pointer"
                              title="Delete Figure"
                            >
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                              </svg>
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                )
              })}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-gray-400 font-semibold">No products found matching filters.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
