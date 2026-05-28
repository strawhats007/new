"use client"

import { Suspense } from "react"
import { useState, useMemo } from "react"
import { useSearchParams } from "next/navigation"

interface Discount {
  id: number
  code: string
  percentage: number
  expiry: string
  active: boolean
}

export default function AdminDiscountsPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center text-gray-400 font-semibold">Loading...</div>}>
      <DiscountsContent />
    </Suspense>
  )
}

function DiscountsContent() {
  const searchParams = useSearchParams()
  const [discounts, setDiscounts] = useState<Discount[]>([
    { id: 1, code: "OTAKU10", percentage: 10, expiry: "2026-06-30", active: true },
    { id: 2, code: "WELCOME15", percentage: 15, expiry: "2026-12-31", active: true },
    { id: 3, code: "SUMMER20", percentage: 20, expiry: "2026-08-15", active: false },
  ])
  const [showModal, setShowModal] = useState(false)
  const [editDiscount, setEditDiscount] = useState<Discount | null>(null)
  const [formCode, setFormCode] = useState("")
  const [formPct, setFormPct] = useState("")
  const [formExpiry, setFormExpiry] = useState("")
  const [search, setSearch] = useState(searchParams.get("q") || "")

  const filtered = useMemo(() => {
    if (!search) return discounts
    const q = search.toLowerCase()
    return discounts.filter(
      (d) =>
        d.code.toLowerCase().includes(q) ||
        d.percentage.toString().includes(q),
    )
  }, [discounts, search])

  function openAddModal() {
    setEditDiscount(null)
    setFormCode("")
    setFormPct("")
    setFormExpiry("")
    setShowModal(true)
  }

  function openEditModal(d: Discount) {
    setEditDiscount(d)
    setFormCode(d.code)
    setFormPct(String(d.percentage))
    setFormExpiry(d.expiry)
    setShowModal(true)
  }

  function saveDiscount() {
    if (!formCode || !formPct || !formExpiry) return
    if (editDiscount) {
      setDiscounts((prev) =>
        prev.map((d) =>
          d.id === editDiscount.id
            ? { ...d, code: formCode.toUpperCase(), percentage: Number(formPct), expiry: formExpiry }
            : d,
        ),
      )
    } else {
      setDiscounts((prev) => [
        ...prev,
        { id: Date.now(), code: formCode.toUpperCase(), percentage: Number(formPct), expiry: formExpiry, active: true },
      ])
    }
    setShowModal(false)
  }

  function toggleDiscount(id: number) {
    setDiscounts((prev) => prev.map((d) => (d.id === id ? { ...d, active: !d.active } : d)))
  }

  function deleteDiscount(id: number) {
    setDiscounts((prev) => prev.filter((d) => d.id !== id))
  }

  return (
    <div className="p-6 md:p-10 space-y-8">
      <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4 w-full md:w-auto">
          <h3 className="font-bold text-lg text-primary">Discount Codes</h3>
          <div className="relative w-full md:w-72">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by code or percentage..."
              className="w-full pl-10 pr-4 py-3 bg-[#f8f9fa] border border-gray-200 rounded-xl outline-none focus:border-accent text-sm font-semibold text-primary transition-all"
            />
            <svg className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 transform -translate-y-1/2 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>
        <button
          onClick={openAddModal}
          className="bg-accent hover:bg-accent-dark text-white px-5 py-3 rounded-xl font-bold text-sm transition-all flex items-center gap-2 shadow-lg shadow-accent/20 cursor-pointer"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          Add Discount Code
        </button>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40" onClick={() => setShowModal(false)}>
          <div className="bg-white rounded-3xl p-6 w-full max-w-md shadow-xl" onClick={(e) => e.stopPropagation()}>
            <h3 className="font-bold text-lg text-primary mb-4">{editDiscount ? "Edit Discount Code" : "New Discount Code"}</h3>
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-1">Coupon Code</label>
                <input value={formCode} onChange={(e) => setFormCode(e.target.value)} placeholder="e.g. SAVE20" className="w-full px-4 py-3 bg-[#f8f9fa] border border-gray-200 rounded-xl text-sm font-semibold outline-none focus:border-accent transition-all uppercase" />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-1">Percentage Off</label>
                <input type="number" value={formPct} onChange={(e) => setFormPct(e.target.value)} placeholder="e.g. 20" className="w-full px-4 py-3 bg-[#f8f9fa] border border-gray-200 rounded-xl text-sm font-semibold outline-none focus:border-accent transition-all" />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-1">Expiry Date</label>
                <input type="date" value={formExpiry} onChange={(e) => setFormExpiry(e.target.value)} className="w-full px-4 py-3 bg-[#f8f9fa] border border-gray-200 rounded-xl text-sm font-semibold outline-none focus:border-accent transition-all" />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button onClick={() => setShowModal(false)} className="px-5 py-3 rounded-xl font-bold text-xs text-gray-500 hover:bg-gray-100 transition-all cursor-pointer">Cancel</button>
                <button onClick={saveDiscount} className="bg-accent hover:bg-accent-dark text-white px-5 py-3 rounded-xl font-bold text-xs transition-all cursor-pointer">
                  {editDiscount ? "Save Changes" : "Add Code"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm space-y-6">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-100 text-gray-400 text-xs font-bold uppercase tracking-wider">
                <th className="pb-5 px-4">Coupon Code</th>
                <th className="pb-5 px-4">Percentage Off</th>
                <th className="pb-5 px-4">Expiry Date</th>
                <th className="pb-5 px-4">Status</th>
                <th className="pb-5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="text-sm font-medium text-primary divide-y divide-gray-50">
              {filtered.map((d) => (
                <tr key={d.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="py-6 px-4">
                    <span className="font-mono font-extrabold text-accent bg-accent/5 px-3 py-1 rounded-lg text-sm">{d.code}</span>
                  </td>
                  <td className="py-6 px-4 font-bold">{d.percentage}%</td>
                  <td className="py-6 px-4 text-gray-500">{new Date(d.expiry).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</td>
                  <td className="py-6 px-4">
                    <label className="relative inline-flex items-center cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={d.active}
                        onChange={() => toggleDiscount(d.id)}
                        className="sr-only peer"
                      />
                      <div className="w-9 h-5 bg-gray-200 rounded-full peer peer-focus:ring-2 peer-focus:ring-accent/20 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-accent" />
                    </label>
                  </td>
                  <td className="py-6 px-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={() => openEditModal(d)}
                        className="p-2 text-gray-400 hover:text-accent hover:bg-accent/5 rounded-xl transition-all cursor-pointer"
                        title="Edit"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                      </button>
                      <button
                        onClick={() => deleteDiscount(d.id)}
                        className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-500/5 rounded-xl transition-all cursor-pointer"
                        title="Delete"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-gray-400 font-semibold">{search ? "No discount codes match your search." : "No discount codes yet."}</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
