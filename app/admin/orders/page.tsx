"use client"

import { Suspense } from "react"
import { useState, useMemo, useEffect, useRef } from "react"
import { useSearchParams } from "next/navigation"

const statusColors: Record<string, string> = {
  Delivered: "border-green-200 bg-green-50 text-green-600",
  Processing: "border-yellow-200 bg-yellow-50 text-yellow-600",
  Shipped: "border-blue-200 bg-blue-50 text-blue-600",
  Pending: "border-yellow-200 bg-yellow-50 text-yellow-600",
  Cancelled: "border-red-200 bg-red-50 text-red-600",
}

function DropdownMenu({
  trigger,
  children,
}: {
  trigger: React.ReactNode
  children: React.ReactNode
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
  return (
    <div ref={ref} className="relative inline-block">
      <div onClick={() => setOpen((o) => !o)}>{trigger}</div>
      {open && (
        <div className="absolute left-0 top-full mt-1.5 w-48 bg-white border border-gray-100 rounded-xl shadow-lg z-30 p-1 space-y-0.5" style={{ opacity: 1, transform: "translateY(0) scale(1)", pointerEvents: "auto" }}>
          {children}
        </div>
      )}
    </div>
  )
}

const ORDERS_PER_PAGE = 8

export default function AdminOrdersPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center text-gray-400 font-semibold">Loading...</div>}>
      <OrdersContent />
    </Suspense>
  )
}

interface AdminOrder {
  id: string
  order_id?: string
  customer_name: string
  created_at: string | null
  total: number
  status: string
  items?: Array<{ product_name: string; quantity: number; price: number }>
  products?: Array<{ product_name: string; quantity: number; price: number }> | string
  email?: string
  phone?: string
  address?: string
  city?: string
  delivery_fee?: number
  subtotal?: number
  discount?: number
}

function OrdersContent() {
  const searchParams = useSearchParams()
  const [orders, setOrders] = useState<AdminOrder[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState(searchParams.get("q") || "")
  const [statusFilter, setStatusFilter] = useState("All")
  const [sortOrder, setSortOrder] = useState("newest")
  const [activeTab, setActiveTab] = useState("All")
  const [page, setPage] = useState(1)
  const [selectedOrder, setSelectedOrder] = useState<AdminOrder | null>(null)

  useEffect(() => {
    fetch("/api/v1/orders")
      .then((res) => res.json())
      .then((json) => {
        setOrders(json.data ?? [])
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  const filtered = useMemo(() => {
    let list = [...orders]
    if (search) {
      const q = search.toLowerCase()
      list = list.filter(
        (o) =>
          (o.order_id || o.id)?.toLowerCase().includes(q) ||
          o.customer_name?.toLowerCase().includes(q)
      )
    }
    if (statusFilter !== "All") {
      list = list.filter((o) => o.status === statusFilter)
    }
    if (activeTab !== "All") {
      list = list.filter((o) => o.status === activeTab)
    }
    list.sort((a, b) => {
      const da = a.created_at ? new Date(a.created_at).getTime() : 0
      const db = b.created_at ? new Date(b.created_at).getTime() : 0
      return sortOrder === "newest" ? db - da : da - db
    })
    return list
  }, [orders, search, statusFilter, sortOrder, activeTab])

  const totalPages = Math.max(1, Math.ceil(filtered.length / ORDERS_PER_PAGE))
  const currentPage = Math.min(page, totalPages)

  const paginated = useMemo(() => {
    const start = (currentPage - 1) * ORDERS_PER_PAGE
    return filtered.slice(start, start + ORDERS_PER_PAGE)
  }, [filtered, currentPage])

  const stats = useMemo(() => {
    const total = orders.length
    const processing = orders.filter((o) => o.status === "Processing").length
    const shipped = orders.filter((o) => o.status === "Shipped").length
    const revenue = orders.reduce((s, o) => s + Number(o.total || 0), 0)
    return { total, processing, shipped, revenue }
  }, [orders])

  const tabs = ["All", "Processing", "Shipped", "Delivered"]

  function updateOrderStatus(newStatus: string) {
    if (!selectedOrder) return
    setOrders((prev) =>
      prev.map((o) =>
        (o.id === selectedOrder.id || o.order_id === selectedOrder.order_id)
          ? { ...o, status: newStatus }
          : o,
      ),
    )
    setSelectedOrder((prev) => (prev ? { ...prev, status: newStatus } : null))
  }

  function formatPrice(val: number | string) {
    return "৳" + Number(val).toLocaleString()
  }

  function parseItems(order: AdminOrder) {
    if (Array.isArray(order.items)) return order.items
    if (Array.isArray(order.products)) return order.products
    if (typeof order.products === "string") {
      try {
        return JSON.parse(order.products)
      } catch {
        return []
      }
    }
    return []
  }

  function getStatusBtnClass(baseStatus: string) {
    const base = "w-full py-2.5 rounded-xl border text-xs font-extrabold uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center "
    if (!selectedOrder) return base + "bg-white border-gray-200 text-gray-400"
    if (selectedOrder.status === baseStatus) {
      const colorMap: Record<string, string> = {
        Processing: "bg-yellow-500 border-yellow-500 text-white shadow-md shadow-yellow-500/10",
        Shipped: "bg-blue-500 border-blue-500 text-white shadow-md shadow-blue-500/10",
        Delivered: "bg-green-500 border-green-500 text-white shadow-md shadow-green-500/10",
      }
      return base + (colorMap[baseStatus] || "")
    }
    const hoverMap: Record<string, string> = {
      Processing: "hover:bg-yellow-50/50 hover:text-yellow-600 hover:border-yellow-200",
      Shipped: "hover:bg-blue-50/50 hover:text-blue-600 hover:border-blue-200",
      Delivered: "hover:bg-green-50/50 hover:text-green-600 hover:border-green-200",
    }
    return base + "bg-white border-gray-200 text-gray-400 " + (hoverMap[baseStatus] || "")
  }

  return (
    <div className="p-6 md:p-10 space-y-8">
      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm flex items-center justify-between group hover:border-accent/30 transition-all hover:scale-[1.01]">
          <div className="space-y-2">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Total Orders</span>
            <h3 className="text-3xl font-heading font-extrabold text-primary tracking-tight">{stats.total}</h3>
            <span className="text-[10px] text-green-500 font-bold bg-green-50 px-2 py-0.5 rounded-full">Live Stats</span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-orange-50 border border-orange-100 flex items-center justify-center text-accent">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
          </div>
        </div>

        <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm flex items-center justify-between group hover:border-accent/30 transition-all hover:scale-[1.01]">
          <div className="space-y-2">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Processing</span>
            <h3 className="text-3xl font-heading font-extrabold text-primary tracking-tight">{stats.processing}</h3>
            <span className="text-[10px] text-amber-500 font-bold bg-amber-50 px-2 py-0.5 rounded-full">In Queue</span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-500">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        </div>

        <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm flex items-center justify-between group hover:border-accent/30 transition-all hover:scale-[1.01]">
          <div className="space-y-2">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Shipped</span>
            <h3 className="text-3xl font-heading font-extrabold text-primary tracking-tight">{stats.shipped}</h3>
            <span className="text-[10px] text-blue-500 font-bold bg-blue-50 px-2 py-0.5 rounded-full">In Transit</span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-500">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 5l7 7-7 7M5 5l7 7-7 7" />
            </svg>
          </div>
        </div>

        <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm flex items-center justify-between group hover:border-accent/30 transition-all hover:scale-[1.01]">
          <div className="space-y-2">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Gross Revenue</span>
            <h3 className="text-3xl font-heading font-extrabold text-primary tracking-tight">৳{stats.revenue.toLocaleString()}</h3>
            <span className="text-[10px] text-emerald-500 font-bold bg-emerald-50 px-2 py-0.5 rounded-full">BDT Value</span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-green-50 border border-green-100 flex items-center justify-center text-green-600">
            <span className="text-xl font-heading font-extrabold">৳</span>
          </div>
        </div>
      </div>

      {/* Filters + Table */}
      <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm space-y-6">
        {/* Filters row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="relative w-full md:w-80">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </span>
            <input
              type="text"
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1) }}
              placeholder="Search by Order ID or Customer..."
              className="w-full pl-10 pr-4 py-3 bg-[#f8f9fa] border border-gray-200 rounded-xl outline-none focus:border-accent text-sm font-semibold text-primary transition-all"
            />
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            {/* Status dropdown */}
            <DropdownMenu
              trigger={
                <div className="bg-white rounded-xl px-4 py-2 flex items-center gap-2 cursor-pointer transition-all duration-300 shadow-sm hover:shadow select-none" style={{ border: "2px solid #d8532e" }}>
                  <span className="text-[10px] uppercase font-bold text-gray-400" style={{ color: "#6b7280" }}>Status:</span>
                  <span className="text-xs font-semibold text-primary">{statusFilter === "All" ? "All Statuses" : statusFilter}</span>
                  <svg className="rotate-chevron" width="12" height="8" viewBox="0 0 12 8" fill="none">
                    <path d="M1 1L6 7L11 1" stroke="#d8532e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              }
            >
              {["All", "Processing", "Shipped", "Delivered"].map((s) => (
                <div
                  key={s}
                  onClick={() => { setStatusFilter(s); setPage(1) }}
                  className={`px-3.5 py-2 text-xs rounded-lg transition-all cursor-pointer ${statusFilter === s ? "bg-accent/10 text-accent font-bold" : "text-gray-700 hover:bg-accent hover:text-white"}`}
                  style={statusFilter === s ? { color: "#e85d04", backgroundColor: "rgba(232,93,4,0.08)" } : {}}
                >
                  {s === "All" ? "All Statuses" : s}
                </div>
              ))}
            </DropdownMenu>

            {/* Sort dropdown */}
            <DropdownMenu
              trigger={
                <div className="bg-white rounded-xl px-4 py-2 flex items-center gap-2 cursor-pointer transition-all duration-300 shadow-sm hover:shadow select-none" style={{ border: "2px solid #d8532e" }}>
                  <span className="text-[10px] uppercase font-bold text-gray-400" style={{ color: "#6b7280" }}>Sort:</span>
                  <span className="text-xs font-semibold text-primary">{sortOrder === "newest" ? "Newest First" : "Oldest First"}</span>
                  <svg className="rotate-chevron" width="12" height="8" viewBox="0 0 12 8" fill="none">
                    <path d="M1 1L6 7L11 1" stroke="#d8532e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              }
            >
              <div
                onClick={() => setSortOrder("newest")}
                className="px-3.5 py-2 text-xs rounded-lg transition-all cursor-pointer text-gray-700 hover:bg-accent hover:text-white"
              >
                Newest First
              </div>
              <div
                onClick={() => setSortOrder("oldest")}
                className="px-3.5 py-2 text-xs rounded-lg transition-all cursor-pointer text-gray-700 hover:bg-accent hover:text-white"
              >
                Oldest First
              </div>
            </DropdownMenu>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-100 flex items-center justify-between pb-1">
          <div className="flex overflow-x-auto scrollbar-hide">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => { setActiveTab(tab); setPage(1) }}
                className={`px-4 py-3 text-xs font-bold uppercase tracking-wider transition-all relative whitespace-nowrap border-b-2 ${
                  activeTab === tab
                    ? "border-accent text-accent"
                    : "border-transparent text-gray-400 hover:text-primary"
                }`}
              >
                {tab === "All" ? "All Orders" : tab}
              </button>
            ))}
          </div>
          <div className="text-[11px] font-bold text-gray-400 tracking-wider">
            Showing {filtered.length} records
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[750px]">
            <thead>
              <tr className="border-b border-gray-100 text-gray-400 text-xs font-bold uppercase tracking-wider">
                <th className="pb-4 px-4">Order ID</th>
                <th className="pb-4 px-4">Customer Name</th>
                <th className="pb-4 px-4">Date</th>
                <th className="pb-4 px-4">Total (BDT)</th>
                <th className="pb-4 px-4">Status</th>
                <th className="pb-4 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="text-sm font-medium text-primary divide-y divide-gray-50">
              {loading ? (
                <tr>
                  <td colSpan={6} className="py-16 text-center text-gray-400 font-semibold">
                    <div className="flex flex-col items-center gap-2">
                      <svg className="w-6 h-6 animate-spin text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Loading database records...
                    </div>
                  </td>
                </tr>
              ) : paginated.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-16 text-center text-gray-400 font-semibold bg-white">
                    <div className="flex flex-col items-center gap-2">
                      <svg className="w-8 h-8 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                      </svg>
                      No matching orders found.
                    </div>
                  </td>
                </tr>
              ) : (
                paginated.map((order) => {
                  const total = order.total || 0
                  const orderId = order.order_id || order.id
                  return (
                    <tr key={order.id || order.order_id} className="hover:bg-gray-50/50 cursor-pointer transition-colors group border-b border-gray-50" onClick={() => setSelectedOrder(order)}>
                      <td className="py-2 px-4 font-bold text-primary group-hover:text-accent transition-colors">
                        {orderId}
                      </td>
                      <td className="py-2 px-4 font-semibold text-primary">{order.customer_name}</td>
                      <td className="py-2 px-4 text-gray-500">
                        {order.created_at
                          ? new Date(order.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
                          : "—"}
                      </td>
                      <td className="py-2 px-4 font-bold text-primary">
                        ৳{Number(total).toLocaleString()}
                      </td>
                      <td className="py-2 px-4">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${order.status === "Processing" ? "bg-yellow-50 text-yellow-600 border-yellow-100" : order.status === "Shipped" ? "bg-blue-50 text-blue-600 border-blue-100" : order.status === "Delivered" ? "bg-green-50 text-green-600 border-green-100" : "bg-gray-50 text-gray-600 border-gray-100"}`}>
                          {order.status || "Pending"}
                        </span>
                      </td>
                      <td className="py-2 px-4 text-right" onClick={(e) => e.stopPropagation()}>
                        <button
                          onClick={() => setSelectedOrder(order)}
                          className="bg-gray-50 border border-gray-100 hover:border-accent hover:bg-accent hover:text-white px-3 py-1.5 rounded-xl font-bold text-xs text-primary transition-all select-none cursor-pointer"
                        >
                          View Details
                        </button>
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {!loading && filtered.length > 0 && (
          <div className="flex items-center justify-between border-t border-gray-100 pt-4">
            <div className="text-xs text-gray-400 font-semibold">
              Showing {(currentPage - 1) * ORDERS_PER_PAGE + 1} to {Math.min(currentPage * ORDERS_PER_PAGE, filtered.length)} of {filtered.length} entries
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={currentPage <= 1}
                className="px-3 py-1.5 rounded-xl border border-gray-100 hover:bg-gray-50 text-xs font-bold text-gray-500 transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                Prev
              </button>
              <div className="flex gap-1">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                  <button
                    key={p}
                    onClick={() => setPage(p)}
                    className={`w-8 h-8 rounded-xl border font-bold text-xs transition-all flex items-center justify-center cursor-pointer ${
                      p === currentPage
                        ? "bg-accent text-white border-accent shadow-sm"
                        : "bg-white border-gray-100 text-gray-500 hover:bg-gray-50"
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage >= totalPages}
                className="px-3 py-1.5 rounded-xl border border-gray-100 hover:bg-gray-50 text-xs font-bold text-gray-500 transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Backdrop Overlay */}
      <div
        onClick={() => setSelectedOrder(null)}
        className={`fixed inset-0 bg-black/40 backdrop-blur-xs z-[9998] transition-opacity duration-300 ${
          selectedOrder ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Slide-in Side Panel */}
      <div
        className={`fixed right-0 top-0 bottom-0 w-[420px] max-w-full bg-white z-[9999] shadow-2xl flex flex-col justify-between transform transition-transform duration-300 ease-out border-l border-gray-100 ${
          selectedOrder ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {selectedOrder && (() => {
          const order = selectedOrder
          const orderId = order.order_id || order.id
          const items = parseItems(order)
          const subtotal = items.reduce((s: number, i: { price: number; qty?: number; quantity: number }) => s + 
(Number(i.price) * Number(i.qty || i.quantity)), 0)
          const deliveryFee = Number(order.delivery_fee || order.deliveryFee || 100)
          const grandTotal = order.total || (subtotal + deliveryFee)
          const dateStr = order.created_at
            ? new Date(order.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
            : order.date || "—"

          return (
            <>
              {/* Panel Header */}
              <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-accent">Order Profile</span>
                  <h3 className="text-lg font-heading font-extrabold text-primary leading-none mt-1">#{orderId}</h3>
                </div>
                <button onClick={() => setSelectedOrder(null)} className="p-2 text-gray-400 hover:text-primary hover:bg-gray-100 rounded-xl transition-all cursor-pointer">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Panel Content */}
              <div className="p-6 overflow-y-auto space-y-6 flex-grow">
                {/* Customer Info */}
                <div className="space-y-4">
                  <h4 className="text-[10px] font-extrabold text-gray-400 uppercase tracking-widest border-b border-gray-100 pb-2">Customer Shipping</h4>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-start gap-3">
                      <svg className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                      <div>
                        <p className="text-xs text-gray-400">Name</p>
                        <p className="font-bold text-primary">{order.customer_name}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <svg className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <div>
                        <p className="text-xs text-gray-400">Address</p>
                        <p className="font-semibold text-primary leading-normal">{order.address}, {order.city}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <svg className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                      <div>
                        <p className="text-xs text-gray-400">Contact</p>
                        <p className="font-semibold text-primary">{order.phone}{order.email ? ` • ${order.email}` : ""}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <svg className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <div>
                        <p className="text-xs text-gray-400">Order Date</p>
                        <p className="font-semibold text-primary">{dateStr}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Order Items */}
                <div className="space-y-3">
                  <h4 className="text-[10px] font-extrabold text-gray-400 uppercase tracking-widest border-b border-gray-100 pb-2">Items Detail</h4>
                  <div className="divide-y divide-gray-50">
                    {items.length === 0 ? (
                      <p className="text-xs text-gray-400 py-3 text-center">No items data available</p>
                    ) : (
                      items.map((item: { product_name: string; quantity: number; price: number; product_image?: string }, idx: number) => {
                        const itemTotal = Number(item.price) * Number(item.qty || item.quantity)
                        return (
                          <div key={idx} className="py-3.5 flex items-center justify-between text-sm">
                            <div className="space-y-0.5">
                              <p className="font-bold text-primary">{item.name}</p>
                              <p className="text-xs text-gray-400 font-semibold">{formatPrice(item.price)} × {item.qty || item.quantity}</p>
                            </div>
                            <span className="font-extrabold text-primary">{formatPrice(itemTotal)}</span>
                          </div>
                        )
                      })
                    )}
                  </div>
                </div>

                {/* Totals Card */}
                <div className="bg-gray-50 border border-gray-100 p-4 rounded-2xl space-y-2 text-sm">
                  <div className="flex justify-between text-gray-500 font-medium">
                    <span>Subtotal</span>
                    <span className="font-bold text-primary">{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-gray-500 font-medium">
                    <span>Delivery Fee</span>
                    <span className="font-bold text-primary">{formatPrice(deliveryFee)}</span>
                  </div>
                  <div className="h-[1px] bg-gray-200 my-1"></div>
                  <div className="flex justify-between text-primary font-bold text-base pt-1">
                    <span>Grand Total</span>
                    <span className="text-accent font-extrabold">{formatPrice(grandTotal)}</span>
                  </div>
                </div>
              </div>

              {/* Panel Footer (Status Toggles) */}
              <div className="p-6 border-t border-gray-100 bg-gray-50/50 space-y-3">
                <h5 className="text-[10px] font-extrabold text-gray-400 uppercase tracking-widest">Update Order Status</h5>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => updateOrderStatus("Processing")}
                    className={getStatusBtnClass("Processing")}
                  >
                    Process
                  </button>
                  <button
                    onClick={() => updateOrderStatus("Shipped")}
                    className={getStatusBtnClass("Shipped")}
                  >
                    Ship
                  </button>
                  <button
                    onClick={() => updateOrderStatus("Delivered")}
                    className={getStatusBtnClass("Delivered")}
                  >
                    Deliver
                  </button>
                </div>
              </div>
            </>
          )
        })()}
      </div>
    </div>
  )
}
