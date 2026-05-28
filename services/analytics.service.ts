import "server-only"
import { createAdminClient } from "./supabase/admin"

export interface DailySales {
  date: string
  revenue: number
  orders: number
}

export interface TopProduct {
  name: string
  total_sold: number
  revenue: number
}

export interface AnalyticsData {
  totalRevenue: number
  totalOrders: number
  totalProducts: number
  totalCustomers: number
  dailySales: DailySales[]
  topProducts: TopProduct[]
  ordersByStatus: { status: string; count: number }[]
}

export async function getAnalyticsData(): Promise<AnalyticsData> {
  const supabase = createAdminClient()

  const { count: totalOrders } = await supabase
    .from("orders")
    .select("*", { count: "exact", head: true })

  const { count: totalProducts } = await supabase
    .from("products")
    .select("*", { count: "exact", head: true })

  const { count: totalCustomers } = await supabase
    .from("profiles")
    .select("*", { count: "exact", head: true })
    .eq("role", "customer")

  const { data: orders } = await supabase
    .from("orders")
    .select("total, status, created_at")

  const totalRevenue = (orders ?? []).reduce(
    (sum, o) => sum + (o.total ?? 0), 0,
  )

  const dailyMap = new Map<string, { revenue: number; orders: number }>()
  const statusMap = new Map<string, number>()
  for (const order of orders ?? []) {
    if (order.created_at) {
      const day = order.created_at.slice(0, 10)
      const entry = dailyMap.get(day) ?? { revenue: 0, orders: 0 }
      entry.revenue += order.total ?? 0
      entry.orders += 1
      dailyMap.set(day, entry)
    }
    if (order.status) {
      statusMap.set(order.status, (statusMap.get(order.status) ?? 0) + 1)
    }
  }

  const dailySales: DailySales[] = Array.from(dailyMap.entries())
    .map(([date, data]) => ({ date, ...data }))
    .sort((a, b) => a.date.localeCompare(b.date))

  const ordersByStatus = Array.from(statusMap.entries()).map(
    ([status, count]) => ({ status, count }),
  )

  const { data: orderItems } = await supabase
    .from("order_items")
    .select("product_name, quantity, price")

  const productMap = new Map<string, { total_sold: number; revenue: number }>()
  for (const item of orderItems ?? []) {
    const entry = productMap.get(item.product_name) ?? {
      total_sold: 0,
      revenue: 0,
    }
    entry.total_sold += item.quantity
    entry.revenue += item.price * item.quantity
    productMap.set(item.product_name, entry)
  }

  const topProducts: TopProduct[] = Array.from(productMap.entries())
    .map(([name, data]) => ({ name, ...data }))
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 10)

  return {
    totalRevenue,
    totalOrders: totalOrders ?? 0,
    totalProducts: totalProducts ?? 0,
    totalCustomers: totalCustomers ?? 0,
    dailySales,
    topProducts,
    ordersByStatus,
  }
}
