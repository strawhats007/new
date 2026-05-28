"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Package } from "lucide-react"
import AccountLayout from "@/features/account/components/AccountLayout"

const statusColors: Record<string, string> = {
  Delivered: "bg-green-100 text-green-700",
  Processing: "bg-blue-100 text-blue-700",
  Pending: "bg-yellow-100 text-yellow-700",
  Cancelled: "bg-red-100 text-red-700",
}

interface OrderRow {
  id: string
  order_id: string
  created_at: string | null
  total: number
  payment_method: string
  status: string
}

export default function OrdersPage() {
  const [orders, setOrders] = useState<OrderRow[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    ;(async () => {
      try {
        const res = await fetch("/api/v1/orders")
        const json = await res.json()
        setOrders(json.data ?? [])
      } catch {
        setOrders([])
      } finally {
        setLoading(false)
      }
    })()
  }, [])

  return (
    <AccountLayout activeTab="orders">
      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-20 bg-gray-50 rounded-2xl animate-pulse" />
          ))}
        </div>
      ) : orders.length === 0 ? (
        <div className="text-center py-16">
          <div className="w-12 h-12 mx-auto mb-4 rounded-2xl bg-gray-50 flex items-center justify-center text-gray-300">
            <Package className="w-5 h-5" strokeWidth={2} />
          </div>
          <h1 className="font-heading text-2xl font-bold mb-2">My Orders</h1>
          <p className="text-text-muted mb-6">You haven&apos;t placed any orders yet.</p>
          <Link
            href="/shop"
            className="bg-accent text-white px-8 py-3 rounded-lg font-semibold hover:bg-accent-dark transition-colors inline-block"
          >
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="bg-white border border-gray-100 rounded-3xl shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-100">
            <h1 className="font-heading text-xl font-bold text-primary">My Orders</h1>
            <p className="text-xs text-gray-400 font-medium mt-0.5">
              {orders.length} order{orders.length !== 1 ? "s" : ""} placed
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50/50 border-b border-gray-100">
                <tr>
                  <th className="text-left px-6 py-3.5 font-bold text-xs text-gray-400 uppercase tracking-wider">Order</th>
                  <th className="text-left px-6 py-3.5 font-bold text-xs text-gray-400 uppercase tracking-wider">Date</th>
                  <th className="text-left px-6 py-3.5 font-bold text-xs text-gray-400 uppercase tracking-wider">Total</th>
                  <th className="text-left px-6 py-3.5 font-bold text-xs text-gray-400 uppercase tracking-wider">Payment</th>
                  <th className="text-left px-6 py-3.5 font-bold text-xs text-gray-400 uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {orders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-6 py-4 font-semibold text-primary">{order.order_id}</td>
                    <td className="px-6 py-4 text-gray-400">
                      {order.created_at
                        ? new Date(order.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
                        : "—"}
                    </td>
                    <td className="px-6 py-4 font-bold text-primary">৳{Number(order.total || 0).toLocaleString()}</td>
                    <td className="px-6 py-4 text-gray-500 capitalize">{order.payment_method || "—"}</td>
                    <td className="px-6 py-4">
                      <span
                        className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${
                          statusColors[order.status] ?? "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {order.status || "Pending"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </AccountLayout>
  )
}
