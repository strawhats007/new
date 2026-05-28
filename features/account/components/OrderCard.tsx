"use client"

import { motion } from "framer-motion"
import { Package, Eye } from "lucide-react"

interface OrderItem {
  name: string
  qty?: number
  quantity?: number
  price: number
}

interface Order {
  id: string | number
  order_id?: string
  created_at?: string
  total?: number
  status?: string
  payment_method?: string
  products?: string | OrderItem[]
  items?: OrderItem[]
}

const statusStyles: Record<string, string> = {
  Delivered: "bg-emerald-50 text-emerald-600 border-emerald-200",
  Processing: "bg-amber-50 text-amber-600 border-amber-200",
  Shipped: "bg-blue-50 text-blue-600 border-blue-200",
  Pending: "bg-gray-50 text-gray-500 border-gray-200",
  Cancelled: "bg-red-50 text-red-500 border-red-200",
}

export default function OrderCard({ order }: { order: Order }) {
  const orderId = order.order_id || String(order.id)
  const date = order.created_at
    ? new Date(order.created_at).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "—"
  const status = order.status || "Pending"
  const total = order.total || 0

  let items: OrderItem[] = []
  if (Array.isArray(order.items)) items = order.items
  else if (typeof order.products === "string") {
    try {
      items = JSON.parse(order.products)
    } catch {}
  } else if (Array.isArray(order.products)) items = order.products

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white border border-gray-100 rounded-2xl p-4 sm:p-5 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 group"
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center text-gray-400 group-hover:text-accent group-hover:border-accent/20 group-hover:bg-accent/5 transition-all">
            <Package className="w-4 h-4" strokeWidth={2} />
          </div>
          <div>
            <p className="font-bold text-sm text-primary">{orderId}</p>
            <p className="text-[11px] text-gray-400 font-medium">{date}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span
            className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold border ${
              statusStyles[status] || "bg-gray-50 text-gray-500 border-gray-200"
            }`}
          >
            {status}
          </span>
          <button className="opacity-0 group-hover:opacity-100 transition-all p-1.5 text-gray-400 hover:text-accent hover:bg-accent/5 rounded-lg cursor-pointer">
            <Eye className="w-3.5 h-3.5" strokeWidth={2} />
          </button>
        </div>
      </div>

      {items.length > 0 && (
        <div className="ml-12 mb-3 space-y-1">
          {items.slice(0, 2).map((item, idx) => (
            <p key={idx} className="text-xs text-gray-500">
              {item.name}{" "}
              <span className="text-gray-400">
                × {item.qty || item.quantity}
              </span>
            </p>
          ))}
          {items.length > 2 && (
            <p className="text-xs text-gray-400 font-medium">
              +{items.length - 2} more items
            </p>
          )}
        </div>
      )}

      <div className="ml-12 flex items-center justify-between pt-3 border-t border-gray-50">
        <span className="text-xs text-gray-400 font-medium">
          {order.payment_method || "—"}
        </span>
        <span className="font-heading font-bold text-sm text-primary">
          ৳{total.toLocaleString()}
        </span>
      </div>
    </motion.div>
  )
}
