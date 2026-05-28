"use client"

import Link from "next/link"
import { useState, useRef } from "react"
import { usePathname, useRouter } from "next/navigation"
import { NotificationBell } from "@/components/admin/NotificationBell"

const navItems = [
  {
    label: "Dashboard",
    href: "/admin/dashboard",
    icon: "M4 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2v-4zM14 16a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2v-4z",
  },
  {
    label: "Products",
    href: "/admin/products",
    icon: "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4",
  },
  {
    label: "Customers",
    href: "/admin/customers",
    icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z",
  },
  {
    label: "Discounts",
    href: "/admin/discounts",
    icon: "M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5a2 2 0 10-2 2h2zm0 0h4m-4 0H8m-2 4h12a2 2 0 012 2v6a2 2 0 01-2 2H6a2 2 0 01-2-2v-6a2 2 0 012-2z",
  },
  {
    label: "Invoice",
    href: "/admin/invoice",
    icon: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
  },
  {
    label: "Orders",
    href: "/admin/orders",
    icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01",
  },
  {
    label: "Settings",
    href: "/admin/settings",
    icon: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065zM15 12a3 3 0 11-6 0 3 3 0 016 0z",
  },
]

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const pathname = usePathname()
  const router = useRouter()
  const [search, setSearch] = useState(
    typeof window !== "undefined" ? new URLSearchParams(window.location.search).get("q") || "" : "",
  )
  const debounceRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  function handleSearch(value: string) {
    setSearch(value)
    clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => {
      const params = new URLSearchParams(window.location.search)
      if (value.trim()) {
        params.set("q", value.trim())
      } else {
        params.delete("q")
      }
      const qs = params.toString()
      router.replace(qs ? `${pathname}?${qs}` : pathname)
    }, 300)
  }

  return (
    <div className="flex min-h-screen bg-[#f8f9fa]">
      {/* Left Sidebar */}
      <aside className="w-64 bg-[#1a1a1a] text-white flex-shrink-0 flex flex-col justify-between p-6 hidden md:flex">
        <div className="space-y-8">
          <Link href="/admin/dashboard" className="flex items-center gap-2 px-2">
            <span className="text-white font-heading font-bold text-2xl tracking-tight">OTAKU</span>
            <span className="text-accent font-heading font-bold text-2xl tracking-tight">VAULTBD</span>
          </Link>
          <nav className="space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                  className={`flex items-center gap-3 px-4 py-3.5 rounded-xl text-sm transition-all ${
                    pathname === item.href
                      ? "bg-accent text-white font-bold"
                      : "text-gray-400 hover:text-white hover:bg-white/5 font-semibold"
                  }`}
                >
                  <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={item.icon} />
                </svg>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <Link
          href="/"
          className="flex items-center gap-3 text-gray-400 hover:text-white px-4 py-3.5 rounded-xl font-semibold text-sm transition-all hover:bg-white/5"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
          Logout
        </Link>
      </aside>

      {/* Mobile menu overlay */}
      {mobileNavOpen && (
        <div className="fixed inset-0 bg-black/40 z-40 md:hidden" onClick={() => setMobileNavOpen(false)} />
      )}

      {/* Mobile menu panel */}
      <div
        className={`fixed top-0 left-0 bottom-0 w-64 bg-[#1a1a1a] text-white z-50 transform transition-transform duration-300 ease-in-out md:hidden ${
          mobileNavOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex flex-col justify-between h-full p-6">
          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <Link href="/admin/dashboard" className="flex items-center gap-2" onClick={() => setMobileNavOpen(false)}>
                <span className="text-white font-heading font-bold text-xl tracking-tight">OTAKU</span>
                <span className="text-accent font-heading font-bold text-xl tracking-tight">VAULTBD</span>
              </Link>
              <button
                onClick={() => setMobileNavOpen(false)}
                className="text-gray-400 hover:text-white p-1 cursor-pointer"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <nav className="space-y-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileNavOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3.5 rounded-xl text-sm transition-all ${
                    pathname === item.href
                      ? "bg-accent text-white font-bold"
                      : "text-gray-400 hover:text-white hover:bg-white/5 font-semibold"
                  }`}
                >
                  <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={item.icon} />
                  </svg>
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
          <Link
            href="/"
            onClick={() => setMobileNavOpen(false)}
            className="flex items-center gap-3 text-gray-400 hover:text-white px-4 py-3.5 rounded-xl font-semibold text-sm transition-all hover:bg-white/5"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            Logout
          </Link>
        </div>
      </div>

      {/* Right side */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Topbar */}
        <header className="h-[75px] bg-white border-b border-gray-100 flex items-center justify-between px-6 md:px-10 flex-shrink-0">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setMobileNavOpen(true)}
              className="md:hidden text-primary p-2 -ml-2 cursor-pointer"
              aria-label="Open menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <h1 className="text-xl font-heading font-extrabold text-primary tracking-tight">Hello, Admin 👋</h1>
          </div>

          {/* Search bar */}
          <div className="w-72 xl:w-96 relative hidden md:block">
            <input
              type="text"
              value={search}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder="Search orders, transactions, figures..."
              className="w-full bg-gray-50 border border-gray-100 rounded-full px-5 py-2.5 outline-none focus:border-accent focus:bg-white text-xs font-semibold pl-11 transition-all"
            />
            <svg className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 transform -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>

          <div className="flex items-center gap-4">
            <NotificationBell />
            <div className="h-10 w-10 rounded-full bg-accent text-white flex items-center justify-center font-bold text-sm tracking-tight border border-accent/20 cursor-pointer shadow-sm">
              AD
            </div>
          </div>
        </header>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto">
          {children}
        </div>
      </div>
    </div>
  )
}
