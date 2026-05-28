"use client"

import { motion } from "framer-motion"
import { Package, ChevronRight } from "lucide-react"
import Link from "next/link"
import OrderCard from "./OrderCard"

interface OrderItem {
  name: string
  qty: number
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

export default function RecentOrders({
  orders,
  loading,
}: {
  orders: Order[]
  loading: boolean
}) {
  const displayOrders = orders.slice(0, 4)

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="bg-white border border-gray-100 rounded-3xl p-6 md:p-7 shadow-sm"
    >
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-accent/10 flex items-center justify-center text-accent">
            <Package className="w-4 h-4" strokeWidth={2} />
          </div>
          <div>
            <h3 className="font-heading font-bold text-lg text-primary">
              Recent Orders
            </h3>
            <p className="text-xs text-gray-400 font-medium">
              Your latest {displayOrders.length} orders
            </p>
          </div>
        </div>
        <Link
          href="/orders"
          className="text-xs font-bold text-accent hover:text-accent-dark flex items-center gap-1 transition-colors group"
        >
          View All
          <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" strokeWidth={3} />
        </Link>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-24 bg-gray-50 rounded-2xl animate-pulse"
            />
          ))}
        </div>
      ) : displayOrders.length === 0 ? (
        <div className="text-center py-12">
          <div className="w-12 h-12 mx-auto mb-3 rounded-2xl bg-gray-50 flex items-center justify-center text-gray-300">
            <Package className="w-5 h-5" strokeWidth={2} />
          </div>
          <p className="text-sm text-gray-400 font-medium mb-1">No orders yet</p>
          <Link
            href="/shop"
            className="text-xs text-accent font-bold hover:underline"
          >
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="space-y-2.5">
          {displayOrders.map((order, idx) => (
            <OrderCard key={order.id || idx} order={order} />
          ))}
        </div>
      )}
    </motion.div>
  )
}
