"use client"

import { useState } from "react"
import Link from "next/link"

const footerSections = [
  {
    title: "Shop",
    links: [
      { label: "All Figures", href: "/shop" },
      { label: "New Arrivals", href: "/shop?tag=new" },
      { label: "Best Sellers", href: "/shop?badge=hot" },
      { label: "Pre-Orders", href: "/shop?badge=upcoming" },
      { label: "Sale Items", href: "/shop?badge=discount" },
    ],
  },
  {
    title: "Series",
    links: [
      { label: "One Piece", href: "/shop?series=One+Piece" },
      { label: "Naruto", href: "/shop?series=Naruto" },
      { label: "Demon Slayer", href: "/shop?series=Demon+Slayer" },
      { label: "Dragon Ball Z", href: "/shop?series=Dragon+Ball+Z" },
      { label: "More Series", href: "/shop" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Contact Us", href: "/about" },
      { label: "Shipping Info", href: "/about" },
      { label: "Return Policy", href: "/about" },
      { label: "Track Order", href: "/account" },
      { label: "FAQ", href: "#faqSection" },
    ],
  },
]

export function Footer() {
  const [openSection, setOpenSection] = useState<number | null>(null)

  return (
    <footer className="bg-primary pt-16 pb-8">
      <div className="max-w-[1600px] mx-auto px-8 md:px-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand Column */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4 hover:opacity-90 transition-opacity">
              <span className="text-white font-heading font-bold text-2xl">OTAKU</span>
              <span className="text-accent font-heading font-bold text-2xl">VAULTBD</span>
            </Link>
            <p className="text-gray-400 text-sm mb-4">
              Your ultimate destination for authentic anime figures and collectibles in Bangladesh. Quality products, competitive prices, excellent service.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-accent transition-all" aria-label="Facebook">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-accent transition-all" aria-label="Instagram">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 6.333 0 6.741 0 12c0 5.259.014 5.668.072 6.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-accent transition-all" aria-label="YouTube">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Link Columns */}
          {footerSections.map((section, i) => (
            <div key={section.title} className="border-b border-white/5 md:border-none pb-4 md:pb-0">
              <h4
                onClick={() => setOpenSection(openSection === i ? null : i)}
                className="font-heading font-bold text-white text-lg mb-4 flex justify-between items-center cursor-pointer md:pointer-events-none select-none"
              >
                <span>{section.title}</span>
                <svg
                  className={`w-4 h-4 md:hidden transition-transform duration-200 ${openSection === i ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                </svg>
              </h4>
              <div
                className={`overflow-hidden transition-all duration-300 ${openSection === i ? "max-h-96" : "max-h-0 md:max-h-none"}`}
              >
                <ul className="space-y-2 pt-2 md:pt-0">
                  {section.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-gray-400 hover:text-accent transition-colors text-sm block py-1"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 text-center">
          <p className="text-gray-500 text-sm">&copy; 2024 OtakuVaultBD. All rights reserved. Made with &hearts; for anime collectors.</p>
        </div>
      </div>
    </footer>
  )
}
