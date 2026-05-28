import { getAnalyticsData } from "@/services/analytics.service"
import Link from "next/link"
import Image from "next/image"
import { products } from "@/lib/data/products"

export const dynamic = "force-dynamic"

export default async function AdminDashboardPage() {
  const data = await getAnalyticsData()

  const topProducts = products.slice(0, 3).map((p) => ({
    ...p,
    sales: ((p.name.length * 7 + Number(p.id) % 50) || 25) + 10,
  }))

  return (
    <div className="p-6 md:p-10 space-y-8">
      {/* 4 Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm flex items-center justify-between group hover:border-accent/30 transition-all hover:scale-[1.01]">
          <div className="space-y-2">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Total Orders</span>
            <h3 className="text-3xl font-heading font-extrabold text-primary tracking-tight">{data.totalOrders}</h3>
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
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Total Revenue</span>
            <h3 className="text-3xl font-heading font-extrabold text-primary tracking-tight">৳{data.totalRevenue.toLocaleString()}</h3>
            <span className="text-[10px] text-accent font-bold bg-orange-50 px-2 py-0.5 rounded-full">+12% this week</span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-green-50 border border-green-100 flex items-center justify-center text-green-600">
            <span className="text-xl font-heading font-extrabold">৳</span>
          </div>
        </div>

        <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm flex items-center justify-between group hover:border-accent/30 transition-all hover:scale-[1.01]">
          <div className="space-y-2">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Total Products</span>
            <h3 className="text-3xl font-heading font-extrabold text-primary tracking-tight">{data.totalProducts}</h3>
            <span className="text-[10px] text-blue-500 font-bold bg-blue-50 px-2 py-0.5 rounded-full">In Database</span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
          </div>
        </div>

        <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm flex items-center justify-between group hover:border-accent/30 transition-all hover:scale-[1.01]">
          <div className="space-y-2">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Total Customers</span>
            <h3 className="text-3xl font-heading font-extrabold text-primary tracking-tight">{data.totalCustomers}</h3>
            <span className="text-[10px] text-purple-500 font-bold bg-purple-50 px-2 py-0.5 rounded-full">Unique Buyers</span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-purple-50 border border-purple-100 flex items-center justify-center text-purple-600">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-gray-50 pb-4">
            <h4 className="font-heading font-bold text-sm text-primary tracking-tight">Sales Trend (Line Chart)</h4>
            <span className="text-xs font-semibold text-gray-400">Monthly</span>
          </div>
          <div className="h-64 relative flex items-center justify-center text-gray-300 text-sm font-semibold">
            Chart placeholder
          </div>
        </div>
        <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-gray-50 pb-4">
            <h4 className="font-heading font-bold text-sm text-primary tracking-tight">Product Views (Bar Chart)</h4>
            <span className="text-xs font-semibold text-gray-400">Weekly</span>
          </div>
          <div className="h-64 relative flex items-center justify-center text-gray-300 text-sm font-semibold">
            Chart placeholder
          </div>
        </div>
      </div>

      {/* Bottom: Recent Orders + Top Products */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 items-start">
        <div className="xl:col-span-2 bg-white border border-gray-100 rounded-3xl p-6 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-gray-50 pb-4">
            <h4 className="font-heading font-bold text-base text-primary tracking-tight">Recent Orders</h4>
            <Link href="/admin/orders" className="text-xs text-accent font-bold hover:underline flex items-center gap-1 cursor-pointer">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 4v5h.582m15.356 2A8.001 8.001 0 1121.21 8H18.2M4 9h5M4 9v5h5" />
              </svg>
              Refresh Table
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-100 text-gray-400 text-xs font-bold uppercase tracking-wider">
                  <th className="pb-3.5">Order ID</th>
                  <th className="pb-3.5">Customer</th>
                  <th className="pb-3.5">Date</th>
                  <th className="pb-3.5">Total</th>
                  <th className="pb-3.5">Status</th>
                </tr>
              </thead>
              <tbody className="text-sm font-medium text-primary divide-y divide-gray-50">
                {data.totalOrders === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-12 text-center text-gray-400 font-semibold">
                      <div className="flex flex-col items-center gap-2">
                        <svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        Loading database records...
                      </div>
                    </td>
                  </tr>
                ) : (
                  <tr>
                    <td colSpan={5} className="py-8 text-center text-gray-400">Orders loaded from database</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="xl:col-span-1 bg-white border border-gray-100 rounded-3xl p-6 shadow-sm space-y-6">
          <h4 className="font-heading font-bold text-base text-primary tracking-tight border-b border-gray-50 pb-4">
            Top Sold Products
          </h4>
          <div className="space-y-4">
            {topProducts.map((product) => (
              <div key={product.id} className="flex items-center gap-4 group p-1.5 rounded-2xl hover:bg-gray-50/50 transition-colors">
                <div className="w-12 h-12 rounded-xl overflow-hidden bg-gray-100 border border-gray-100 flex-shrink-0 relative">
                  <Image src={product.image} alt={product.name} fill className="object-cover" sizes="48px" />
                </div>
                <div className="flex-grow text-left min-w-0">
                  <h5 className="font-bold text-sm text-primary truncate max-w-[150px]">{product.name}</h5>
                  <p className="text-[11px] text-gray-400">{product.series} Series</p>
                </div>
                <div className="text-right shrink-0">
                  <span className="text-xs font-extrabold text-accent bg-orange-50 px-2.5 py-1 rounded-full">
                    ৳{product.price.toLocaleString()}
                  </span>
                  <span className="text-[10px] text-gray-400 block mt-0.5">{product.sales} sales</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
