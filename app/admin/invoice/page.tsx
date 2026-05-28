"use client"

import { Suspense } from "react"
import { useState, useMemo } from "react"
import { useSearchParams } from "next/navigation"

interface InvoiceProduct {
  name: string
  quantity: number
  price: number
}

interface InvoiceOrder {
  order_id: string
  customer_name: string
  email: string
  phone: string
  address: string
  city: string
  created_at: string
  subtotal: number
  delivery_fee: number
  total: number
  payment_method: string
  products: InvoiceProduct[]
}

const MOCK_INVOICES: InvoiceOrder[] = [
  {
    order_id: "OV-738592",
    customer_name: "Tanvir Rahman",
    email: "tanvir@gmail.com",
    phone: "01711223344",
    address: "House 24, Road 12, Banani",
    city: "Dhaka",
    created_at: new Date(Date.now() - 3600000 * 2).toISOString(),
    subtotal: 4799,
    delivery_fee: 100,
    total: 4899,
    payment_method: "Cash on Delivery",
    products: [
      { name: "Luffy Gear 5 Figure", quantity: 1, price: 2899 },
      { name: "Demon Slayer Keyring", quantity: 2, price: 950 },
    ],
  },
  {
    order_id: "OV-184950",
    customer_name: "Nabil Ahmed",
    email: "nabil@gmail.com",
    phone: "01822334455",
    address: "Flat 4B, Plaza Heights, Dhanmondi",
    city: "Dhaka",
    created_at: new Date(Date.now() - 3600000 * 18).toISOString(),
    subtotal: 10399,
    delivery_fee: 100,
    total: 10499,
    payment_method: "bKash Online",
    products: [
      { name: "Gojo Satoru Premium Statue", quantity: 1, price: 10399 },
    ],
  },
  {
    order_id: "OV-658291",
    customer_name: "Sajjad Hossain",
    email: "sajjad@gmail.com",
    phone: "01933445566",
    address: "Sector 4, Uttara",
    city: "Dhaka",
    created_at: new Date(Date.now() - 3600000 * 26).toISOString(),
    subtotal: 3099,
    delivery_fee: 100,
    total: 3199,
    payment_method: "Cash on Delivery",
    products: [
      { name: "Nezuko Demon Form Figure", quantity: 1, price: 3099 },
    ],
  },
  {
    order_id: "OV-451237",
    customer_name: "Rafiq Hasan",
    email: "rafiq@gmail.com",
    phone: "01655667788",
    address: "House 8, Road 4, Gulshan",
    city: "Dhaka",
    created_at: new Date(Date.now() - 3600000 * 48).toISOString(),
    subtotal: 8500,
    delivery_fee: 100,
    total: 8600,
    payment_method: "Nagad",
    products: [
      { name: "Naruto Hokage 6th Figure", quantity: 1, price: 5500 },
      { name: "Sharingan Keychain", quantity: 3, price: 3000 },
    ],
  },
  {
    order_id: "OV-892354",
    customer_name: "Sadia Islam",
    email: "sadia@gmail.com",
    phone: "01588990011",
    address: "Apartment 3A, Rupayan Tower, Mirpur",
    city: "Dhaka",
    created_at: new Date(Date.now() - 3600000 * 72).toISOString(),
    subtotal: 12200,
    delivery_fee: 100,
    total: 12300,
    payment_method: "bKash Online",
    products: [
      { name: "Attack on Titan Levi Figure", quantity: 1, price: 8200 },
      { name: "Survey Corps Badge", quantity: 2, price: 4000 },
    ],
  },
]

export default function AdminInvoicePage() {
  return (
    <Suspense fallback={<div className="p-10 text-center text-gray-400 font-semibold">Loading...</div>}>
      <InvoiceContent />
    </Suspense>
  )
}

function InvoiceContent() {
  const searchParams = useSearchParams()
  const [selectedOrder, setSelectedOrder] = useState<InvoiceOrder | null>(null)
  const [search, setSearch] = useState(searchParams.get("q") || "")

  const filtered = useMemo(() => {
    if (!search) return MOCK_INVOICES
    const q = search.toLowerCase()
    return MOCK_INVOICES.filter(
      (o) =>
        o.order_id.toLowerCase().includes(q) ||
        o.customer_name.toLowerCase().includes(q),
    )
  }, [search])

  return (
    <div className="p-6 md:p-10 space-y-8">
      <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4 w-full md:w-auto">
          <h3 className="font-bold text-lg text-primary">Invoices Generator</h3>
          <div className="relative w-full md:w-72">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by Order ID or Customer..."
              className="w-full pl-10 pr-4 py-3 bg-[#f8f9fa] border border-gray-200 rounded-xl outline-none focus:border-accent text-sm font-semibold text-primary transition-all"
            />
            <svg className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 transform -translate-y-1/2 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>
      </div>

      <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm space-y-6">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-100 text-gray-400 text-xs font-bold uppercase tracking-wider">
                <th className="pb-5 px-4">Order ID</th>
                <th className="pb-5 px-4">Customer</th>
                <th className="pb-5 px-4">Date</th>
                <th className="pb-5 px-4">Total Amount</th>
                <th className="pb-5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="text-sm font-medium text-primary divide-y divide-gray-50">
              {filtered.map((order) => (
                <tr key={order.order_id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="py-6 px-4 font-bold text-accent">#{order.order_id}</td>
                  <td className="py-6 px-4 font-semibold">{order.customer_name}</td>
                  <td className="py-6 px-4 text-gray-500">
                    {new Date(order.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                  </td>
                  <td className="py-6 px-4 font-bold">৳{order.total.toLocaleString()}</td>
                  <td className="py-6 px-4 text-right">
                    <button
                      onClick={() => setSelectedOrder(order)}
                      className="bg-accent/10 hover:bg-accent text-accent hover:text-white px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer select-none"
                    >
                      Generate Invoice
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-gray-400 font-semibold">{search ? "No orders match your search." : "No orders found."}</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Invoice Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40" onClick={() => setSelectedOrder(null)}>
          <div
            className="bg-white rounded-3xl p-8 w-full max-w-4xl shadow-2xl max-h-[90vh] overflow-y-auto mx-4"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-gray-50 pb-4 flex-shrink-0">
              <h3 className="text-xl font-heading font-bold text-primary">Invoice Preview</h3>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => window.print()}
                  className="bg-accent hover:bg-accent-dark text-white px-4 py-2.5 rounded-xl font-bold text-xs transition-all flex items-center gap-2 shadow-lg shadow-accent/20 cursor-pointer select-none"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                  </svg>
                  Print Invoice
                </button>
                <button onClick={() => setSelectedOrder(null)} className="text-gray-400 hover:text-primary transition-colors cursor-pointer">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Invoice Content */}
            <div className="overflow-y-auto space-y-8 p-4 bg-white text-primary flex-grow font-sans">
              {(() => {
                const order = selectedOrder!
                const dateObj = new Date(order.created_at)
                const invoiceDate = dateObj.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })
                const subtotal = order.subtotal
                const deliveryFee = order.delivery_fee
                const total = order.total

                const itemsHtml = order.products.map((item, index) => {
                  const itemTotal = Number(item.price) * Number(item.quantity)
                  return (
                    <tr key={index} className="text-sm hover:bg-gray-50/30 transition-colors">
                      <td className="py-4 px-4 text-center text-gray-500 font-semibold">{index + 1}</td>
                      <td className="py-4 px-4 text-gray-800 font-bold">{item.name}</td>
                      <td className="py-4 px-4 text-center text-gray-700 font-bold">{item.quantity}</td>
                      <td className="py-4 px-4 text-right text-gray-700 font-semibold">৳{Number(item.price).toLocaleString()}</td>
                      <td className="py-4 px-4 text-right text-gray-900 font-extrabold">৳{itemTotal.toLocaleString()}</td>
                    </tr>
                  )
                })

                return (
                  <>
                    {/* Logo & Branded Header */}
                    <div className="bg-[#111827] text-white p-8 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 relative overflow-hidden shadow-xl">
                      <div className="absolute right-0 top-0 w-64 h-64 bg-[#e85d04]/5 rounded-full blur-3xl pointer-events-none"></div>
                      <div className="relative z-10">
                        <div className="flex items-center gap-2 mb-1.5">
                          <span className="text-white font-heading font-black text-3xl tracking-tight">OTAKU</span>
                          <span className="text-[#e85d04] font-heading font-black text-3xl tracking-tight">VAULTBD</span>
                        </div>
                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">The Ultimate Anime Merchandise Hub</p>
                      </div>
                      <div className="relative z-10 text-left sm:text-right text-xs text-gray-400 font-semibold space-y-1.5">
                        <p className="text-sm font-bold text-white">Otaku VaultBD Bangladesh</p>
                        <p className="flex items-center sm:justify-end gap-1.5">
                          <svg className="w-3.5 h-3.5 text-[#e85d04]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L22 8m-2 11a2 2 0 01-2 2H6a2 2 0 01-2-2V8a2 2 0 012-2h12a2 2 0 012 2v11z" />
                          </svg>
                          support@otakuvault.com
                        </p>
                        <p className="flex items-center sm:justify-end gap-1.5">
                          <svg className="w-3.5 h-3.5 text-[#e85d04]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                          Dhaka, Bangladesh
                        </p>
                      </div>
                    </div>

                    {/* Billing & Invoice Info */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 pb-2 text-sm border-b border-gray-100">
                      <div className="space-y-2 bg-gray-50/50 p-6 rounded-2xl border border-gray-100">
                        <h4 className="text-xs font-bold text-[#e85d04] uppercase tracking-widest border-b border-gray-100 pb-2">BILL TO</h4>
                        <div className="space-y-1">
                          <p className="font-extrabold text-gray-800 text-base">{order.customer_name}</p>
                          <p className="font-bold text-gray-600 flex items-center gap-1.5">
                            <svg className="w-3.5 h-3.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                            </svg>
                            {order.phone}
                          </p>
                          <p className="font-semibold text-gray-500 flex items-center gap-1.5">
                            <svg className="w-3.5 h-3.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L22 8m-2 11a2 2 0 01-2 2H6a2 2 0 01-2-2V8a2 2 0 012-2h12a2 2 0 012 2v11z" />
                            </svg>
                            {order.email}
                          </p>
                          <p className="font-semibold text-gray-500 flex items-start gap-1.5 pt-1">
                            <svg className="w-4 h-4 text-gray-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            <span className="max-w-[280px]">{order.address}, {order.city}</span>
                          </p>
                        </div>
                      </div>

                      <div className="space-y-2 bg-gray-50/50 p-6 rounded-2xl border border-gray-100">
                        <h4 className="text-xs font-bold text-gray-500 uppercase tracking-widest border-b border-gray-100 pb-2 md:text-right">INVOICE INFO</h4>
                        <div className="space-y-2.5 text-left md:text-right">
                          <p className="font-semibold text-gray-500">Invoice No: <span className="font-extrabold text-gray-800">#{order.order_id}</span></p>
                          <p className="font-semibold text-gray-500">Date: <span className="font-bold text-gray-800">{invoiceDate}</span></p>
                          <p className="font-semibold text-gray-500">Payment: <span className="font-bold text-gray-800">{order.payment_method}</span></p>
                          <p className="font-semibold text-gray-500 flex items-center md:justify-end gap-2">
                            Status:
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-500/10 text-emerald-600 border border-emerald-500/20 uppercase tracking-wider">
                              Paid
                            </span>
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Items Details Table */}
                    <div className="border border-gray-100 rounded-2xl overflow-hidden mt-6 shadow-sm">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-gray-50/75 border-b border-gray-100 text-gray-500 text-xs font-bold uppercase tracking-wider">
                            <th className="py-4 px-4 w-12 text-center">#</th>
                            <th className="py-4 px-4">Item Description</th>
                            <th className="py-4 px-4 text-center w-20">QTY</th>
                            <th className="py-4 px-4 text-right w-32">Unit Price</th>
                            <th className="py-4 px-4 text-right w-32">Total</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                          {itemsHtml}
                        </tbody>
                      </table>
                    </div>

                    {/* Summary Panel */}
                    <div className="flex justify-end pt-4">
                      <div className="w-full md:w-80 space-y-3 bg-gray-50/50 p-6 rounded-2xl border border-gray-100 shadow-sm">
                        <div className="flex justify-between text-sm text-gray-500 font-semibold border-b border-gray-100 pb-2">
                          <span>Subtotal</span>
                          <span className="text-gray-800 font-bold">৳{subtotal.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between text-sm text-gray-500 font-semibold border-b border-gray-100 pb-2">
                          <span>Delivery Fee</span>
                          <span className="text-gray-800 font-bold">৳{deliveryFee.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between text-base font-extrabold pt-1">
                          <span className="text-gray-800">Grand Total</span>
                          <span className="text-[#e85d04] text-xl font-black">৳{total.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>

                    {/* Invoice Footer */}
                    <div className="text-center pt-8 border-t border-gray-100 space-y-2 mt-8 flex-shrink-0">
                      <h5 className="font-extrabold text-sm text-gray-800">Thank you for your purchase!</h5>
                      <p className="text-xs text-[#e85d04] font-bold tracking-widest uppercase hover:underline cursor-pointer select-none">WWW.OTAKUVAULT.COM</p>
                      <p className="text-[10px] text-gray-400 font-semibold">If you have any questions concerning this invoice, contact support@otakuvault.com</p>
                    </div>
                  </>
                )
              })()}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
