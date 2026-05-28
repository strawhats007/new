import { getAnalyticsData } from "@/services/analytics.service"
import { AnalyticsClient } from "@/components/charts/AnalyticsClient"

export const dynamic = "force-dynamic"

export default async function AdminAnalyticsPage() {
  const data = await getAnalyticsData()

  return (
    <div className="p-8">
      <h1 className="font-heading text-2xl font-bold mb-6">Analytics</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
          <p className="text-xs text-text-muted mb-1">Total Revenue</p>
          <p className="text-xl font-bold">৳{data.totalRevenue.toLocaleString()}</p>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
          <p className="text-xs text-text-muted mb-1">Total Orders</p>
          <p className="text-xl font-bold">{data.totalOrders}</p>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
          <p className="text-xs text-text-muted mb-1">Products</p>
          <p className="text-xl font-bold">{data.totalProducts}</p>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
          <p className="text-xs text-text-muted mb-1">Customers</p>
          <p className="text-xl font-bold">{data.totalCustomers}</p>
        </div>
      </div>

      <AnalyticsClient data={data} />
    </div>
  )
}
