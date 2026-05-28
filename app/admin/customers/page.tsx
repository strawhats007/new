"use client"

import { Suspense } from "react"
import { useState } from "react"
import { useSearchParams } from "next/navigation"

const MOCK_CUSTOMERS = [
  { name: "Rafiq Hasan", email: "rafiq.hasan@email.com", phone: "+880 1712-345678", orders: 5, spent: 24500 },
  { name: "Sadia Islam", email: "sadia.islam@email.com", phone: "+880 1812-987654", orders: 3, spent: 18200 },
  { name: "Tanvir Ahmed", email: "tanvir.ahmed@email.com", phone: "+880 1612-456789", orders: 8, spent: 52100 },
  { name: "Nusrat Jahan", email: "nusrat.jahan@email.com", phone: "+880 1912-321654", orders: 2, spent: 8900 },
  { name: "Mehedi Hasan", email: "mehedi.hasan@email.com", phone: "+880 1312-654321", orders: 1, spent: 3500 },
]

export default function AdminCustomersPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center text-gray-400 font-semibold">Loading...</div>}>
      <CustomersContent />
    </Suspense>
  )
}

function CustomersContent() {
  const searchParams = useSearchParams()
  const [search, setSearch] = useState(searchParams.get("q") || "")

  const filtered = MOCK_CUSTOMERS.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase()) ||
      c.phone.includes(search)
  )

  return (
    <div className="p-6 md:p-10 space-y-8">
      <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 w-full md:w-auto">
          <h3 className="font-bold text-lg text-primary">Customers Directory</h3>
        </div>
        <div className="relative w-full md:w-80">
          <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </span>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, email, or phone..."
            className="w-full pl-10 pr-4 py-3 bg-[#f8f9fa] border border-gray-200 rounded-xl outline-none focus:border-accent text-sm font-semibold text-primary transition-all"
          />
        </div>
      </div>

      <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm space-y-6">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-100 text-gray-400 text-xs font-bold uppercase tracking-wider">
                <th className="pb-5 px-4">Customer Name</th>
                <th className="pb-5 px-4">Email Address</th>
                <th className="pb-5 px-4">Phone Number</th>
                <th className="pb-5 px-4 text-center">Total Orders</th>
                <th className="pb-5 px-4 text-right">Total Spent</th>
              </tr>
            </thead>
            <tbody className="text-sm font-medium text-primary divide-y divide-gray-50">
              {filtered.map((c, i) => (
                <tr key={i} className="hover:bg-gray-50/50 transition-colors">
                  <td className="py-6 px-4 font-bold">{c.name}</td>
                  <td className="py-6 px-4 text-gray-600">{c.email}</td>
                  <td className="py-6 px-4 text-gray-600">{c.phone}</td>
                  <td className="py-6 px-4 text-center">
                    <span className="inline-flex items-center px-3 py-1 rounded-lg text-xs font-bold bg-blue-50 text-blue-600 border border-blue-100">
                      {c.orders} orders
                    </span>
                  </td>
                  <td className="py-6 px-4 text-right font-bold">৳{c.spent.toLocaleString()}</td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-gray-400 font-semibold">No customers found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
