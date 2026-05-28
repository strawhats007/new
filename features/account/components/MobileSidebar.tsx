"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { X } from "lucide-react"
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

export default function MobileSidebar({
  open,
  onClose,
  activeTab,
  onTabChange,
}: {
  open: boolean
  onClose: () => void
  activeTab: string
  onTabChange: (tab: string) => void
}) {
  const pathname = usePathname()
  const { signOut } = useAuth()
  const router = useRouter()

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
            onClick={onClose}
          />
          <motion.aside
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed top-0 left-0 bottom-0 w-72 bg-white z-50 shadow-2xl flex flex-col"
          >
            <div className="flex items-center justify-between p-5 border-b border-gray-100">
              <span className="font-heading font-bold text-lg text-primary">Menu</span>
              <button
                onClick={onClose}
                className="p-2 text-gray-400 hover:text-primary hover:bg-gray-100 rounded-xl transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" strokeWidth={2} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-1">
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
                      onClick={onClose}
                      className={`flex items-center gap-3 px-4 py-3.5 rounded-2xl text-sm font-medium transition-all duration-200 ${
                        isActive
                          ? "text-white bg-accent shadow-lg shadow-accent/20"
                          : "text-gray-500 hover:text-primary hover:bg-gray-50"
                      }`}
                    >
                      <Icon className="w-4 h-4" strokeWidth={2} />
                      <span>{item.label}</span>
                    </Link>
                  )
                }

                return (
                  <button
                    key={item.slug}
                    onClick={() => { onTabChange(item.slug); onClose() }}
                    className={`flex items-center gap-3 px-4 py-3.5 rounded-2xl text-sm font-medium transition-all duration-200 w-full text-left ${
                      isActive
                        ? "text-white bg-accent shadow-lg shadow-accent/20"
                        : "text-gray-500 hover:text-primary hover:bg-gray-50"
                    }`}
                  >
                    <Icon className="w-4 h-4" strokeWidth={2} />
                    <span>{item.label}</span>
                  </button>
                )
              })}
              <div className="h-px bg-gray-100 my-3" />
              <button
                onClick={() => { signOut(); router.push("/"); onClose() }}
                className="flex items-center gap-3 px-4 py-3.5 rounded-2xl text-sm font-medium text-gray-500 hover:text-red-500 hover:bg-red-50 transition-all duration-200 w-full text-left"
              >
                <LogOut className="w-4 h-4" strokeWidth={2} />
                <span>Logout</span>
              </button>
            </div>
            <div className="p-5 border-t border-gray-100">
              <Link
                href="/"
                onClick={onClose}
                className="text-xs text-gray-400 hover:text-accent font-semibold transition-colors"
              >
                &larr; Back to shop
              </Link>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
