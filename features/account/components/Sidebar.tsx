"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { motion } from "framer-motion"
import {
  LayoutDashboard,
  Package,
  Heart,
  Star,
  Wallet,
  Settings,
  LogOut,
} from "lucide-react"
import { useAuth } from "@/features/auth"

const navItems = [
  { label: "Dashboard", slug: "dashboard", icon: LayoutDashboard },
  { label: "My Orders", slug: "orders", icon: Package, href: "/orders" },
  { label: "Wishlist", slug: "wishlist", icon: Heart, href: "/wishlist" },
  { label: "Reviews", slug: "reviews", icon: Star },
  { label: "Wallet", slug: "wallet", icon: Wallet },
  { label: "Settings", slug: "settings", icon: Settings },
]

export default function Sidebar({
  activeTab,
  onTabChange,
}: {
  activeTab: string
  onTabChange: (tab: string) => void
}) {
  const pathname = usePathname()
  const { signOut } = useAuth()
  const router = useRouter()

  return (
    <aside className="w-64 flex-shrink-0 hidden lg:block">
      <div className="sticky top-8 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = item.href
            ? pathname === item.href
            : activeTab === item.slug

          if (item.href) {
            return (
              <Link
                key={item.slug}
                href={item.href}
                className={`group relative flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "text-white bg-accent shadow-lg shadow-accent/20"
                    : "text-gray-400 hover:text-primary hover:bg-gray-100"
                }`}
              >
                <Icon className="w-4 h-4" strokeWidth={2} />
                <span>{item.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="sidebar-active"
                    className="absolute inset-0 rounded-2xl bg-accent -z-10"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
              </Link>
            )
          }

          return (
            <button
              key={item.slug}
              onClick={() => onTabChange(item.slug)}
              className={`group relative flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium transition-all duration-200 w-full text-left ${
                isActive
                  ? "text-white bg-accent shadow-lg shadow-accent/20"
                  : "text-gray-400 hover:text-primary hover:bg-gray-100"
              }`}
            >
              <Icon className="w-4 h-4" strokeWidth={2} />
              <span>{item.label}</span>
              {isActive && (
                <motion.div
                  layoutId="sidebar-active"
                  className="absolute inset-0 rounded-2xl bg-accent -z-10"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
            </button>
          )
        })}

        <div className="h-px bg-gray-100 my-3 mx-4" />

        <button
          onClick={() => { signOut(); router.push("/") }}
          className="group relative flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium text-gray-400 hover:text-red-500 hover:bg-red-50 transition-all duration-200 w-full text-left"
        >
          <LogOut className="w-4 h-4" strokeWidth={2} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  )
}
