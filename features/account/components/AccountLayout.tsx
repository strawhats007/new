"use client"

import { useState, type ReactNode } from "react"
import { Menu } from "lucide-react"
import Sidebar from "./Sidebar"
import MobileSidebar from "./MobileSidebar"

export default function AccountLayout({
  activeTab,
  onTabChange,
  children,
}: {
  activeTab: string
  onTabChange?: (tab: string) => void
  children: ReactNode
}) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false)

  return (
    <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 py-6 md:py-10">
      {/* Mobile header */}
      <div className="flex items-center justify-between lg:hidden mb-6">
        <div>
          <h1 className="font-heading font-bold text-xl text-primary">Account</h1>
          <p className="text-xs text-gray-400 font-medium">Customer dashboard</p>
        </div>
        <button
          onClick={() => setMobileNavOpen(true)}
          className="p-2.5 text-gray-500 hover:text-primary hover:bg-gray-100 rounded-xl transition-colors cursor-pointer"
        >
          <Menu className="w-5 h-5" strokeWidth={2} />
        </button>
      </div>

      <div className="flex gap-8 lg:gap-10">
        <Sidebar activeTab={activeTab} onTabChange={onTabChange || (() => {})} />

        <MobileSidebar
          open={mobileNavOpen}
          onClose={() => setMobileNavOpen(false)}
          activeTab={activeTab}
          onTabChange={onTabChange || (() => {})}
        />

        <main className="flex-1 min-w-0">{children}</main>
      </div>
    </div>
  )
}
