"use client"

import dynamic from "next/dynamic"
import type { AnalyticsData } from "@/services/analytics.service"

const SalesChart = dynamic(() => import("./SalesChart").then((m) => ({ default: m.SalesChart })), { ssr: false })
const TopProductsChart = dynamic(() => import("./TopProductsChart").then((m) => ({ default: m.TopProductsChart })), { ssr: false })
const OrdersPieChart = dynamic(() => import("./OrdersPieChart").then((m) => ({ default: m.OrdersPieChart })), { ssr: false })

export function AnalyticsClient({ data }: { data: AnalyticsData }) {
  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h2 className="font-heading text-base font-bold mb-4">Sales Trend</h2>
          <SalesChart data={data.dailySales} />
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h2 className="font-heading text-base font-bold mb-4">Orders by Status</h2>
          <OrdersPieChart data={data.ordersByStatus} />
        </div>
      </div>
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h2 className="font-heading text-base font-bold mb-4">Top Products</h2>
        <TopProductsChart data={data.topProducts} />
      </div>
    </>
  )
}
