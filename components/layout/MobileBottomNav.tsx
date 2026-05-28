"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

const tabs = [
  { label: "Home", href: "/", icon: "home" },
  { label: "Shop", href: "/shop", icon: "shop" },
  { label: "Cart", href: "/cart", icon: "cart" },
  { label: "Wishlist", href: "/wishlist", icon: "wishlist" },
  { label: "Profile", href: "/profile", icon: "profile" },
]

function TabIcon({ icon, active }: { icon: string; active: boolean }) {
  const cls = active ? "text-accent" : "text-gray-400"
  const svgProps = { className: `w-6 h-6 ${cls}`, fill: "none", stroke: "currentColor", strokeWidth: "2", viewBox: "0 0 24 24" }

  switch (icon) {
    case "home":
      return (
        <svg {...svgProps}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      )
    case "shop":
      return (
        <svg {...svgProps}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
        </svg>
      )
    case "cart":
      return (
        <svg {...svgProps}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
        </svg>
      )
    case "wishlist":
      return (
        <svg {...svgProps}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      )
    case "profile":
      return (
        <svg {...svgProps}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      )
    default:
      return null
  }
}

export function MobileBottomNav() {
  const pathname = usePathname()

  function isActive(href: string) {
    if (href === "/") return pathname === "/"
    return pathname.startsWith(href)
  }

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 lg:hidden safe-area-bottom">
      <div className="flex items-center justify-around h-16">
        {tabs.map((tab) => {
          const active = isActive(tab.href)
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={`flex flex-col items-center justify-center gap-0.5 min-w-0 flex-1 h-full transition-colors ${
                active ? "text-accent" : "text-gray-400 hover:text-gray-600"
              }`}
            >
              <TabIcon icon={tab.icon} active={active} />
              <span className={`text-[10px] leading-tight ${active ? "font-semibold" : ""}`}>{tab.label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
