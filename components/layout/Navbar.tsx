"use client"

import { useState, useRef, useMemo, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { Search, X } from "lucide-react"
import { useCartStore } from "@/features/cart/store/cartStore"
import { useAuth } from "@/features/auth"
import { useProductStore } from "@/stores/productStore"
import Image from "next/image"

const navLinks = [
  { href: "/", label: "Home" },
  {
    label: "Shop",
    dropdown: [
      { href: "/shop", label: "All Figures" },
      { href: "/shop?category=Action+Figures", label: "Action Figures" },
      { href: "/shop?category=Nendoroids", label: "Nendoroids" },
      { href: "/shop?category=Statues", label: "Statues / PVC" },
    ],
  },
  {
    label: "Series",
    dropdown: [
      { href: "/series?name=One+Piece", label: "One Piece" },
      { href: "/series?name=Naruto", label: "Naruto" },
      { href: "/series?name=Demon+Slayer", label: "Demon Slayer" },
      { href: "/series?name=Dragon+Ball+Z", label: "Dragon Ball Z" },
      { href: "/series?name=Jujutsu+Kaisen", label: "Jujutsu Kaisen" },
      { href: "/series?name=Attack+on+Titan", label: "Attack on Titan" },
      { href: "/series?name=My+Hero+Academia", label: "My Hero Academia" },
    ],
  },
  {
    label: "New Arrivals",
    dropdown: [
      { href: "/new-arrivals?tag=new", label: "New" },
      { href: "/new-arrivals?tag=hot", label: "Hot" },
      { href: "/new-arrivals?tag=discount", label: "Discount" },
    ],
  },
  { href: "/about", label: "About" },
]

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [mobileSearchQuery, setMobileSearchQuery] = useState("")
  const cartCount = useCartStore((s) => s.totalItems())
  const { user, loading } = useAuth()
  const products = useProductStore((s) => s.products)
  const router = useRouter()
  const desktopInputRef = useRef<HTMLInputElement>(null)
  const searchRef = useRef<HTMLDivElement>(null)
  const [showSuggestions, setShowSuggestions] = useState(false)

  const suggestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (!q || q.length < 2) return []
    return products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.series.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q),
      )
      .slice(0, 8)
  }, [searchQuery, products])

  function handleSuggestionClick(productId: string) {
    setSearchQuery("")
    setShowSuggestions(false)
    router.push(`/products/${productId}`)
  }

  function handleSearchFocus() {
    if (suggestions.length > 0) setShowSuggestions(true)
  }

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setShowSuggestions(false)
      }
    }
    document.addEventListener("mousedown", handleClick)
    return () => document.removeEventListener("mousedown", handleClick)
  }, [])



  function handleDesktopSearch(e: React.FormEvent | React.MouseEvent) {
    e.preventDefault()
    const q = searchQuery.trim()
    if (q) {
      router.push(`/shop?search=${encodeURIComponent(q)}`)
    } else {
      router.push("/shop")
    }
  }

  function handleMobileSearch(e: React.FormEvent | React.MouseEvent) {
    e.preventDefault()
    const q = mobileSearchQuery.trim()
    setMobileOpen(false)
    if (q) {
      router.push(`/shop?search=${encodeURIComponent(q)}`)
    } else {
      router.push("/shop")
    }
  }

  function handleDesktopKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter") {
      handleDesktopSearch(e)
    }
  }

  function handleMobileKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter") {
      handleMobileSearch(e)
    }
  }

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-md z-50 border-b border-border/50">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8 h-[70px] flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-1 shrink-0">
          <span className="text-primary font-heading font-bold text-xl sm:text-2xl tracking-tight">
            OTAKU
          </span>
          <span className="text-accent font-heading font-bold text-xl sm:text-2xl tracking-tight">
            VAULTBD
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-6 absolute left-1/2 -translate-x-1/2">
          {navLinks.map((link) =>
            "dropdown" in link ? (
              <div
                key={link.label}
                className="relative py-2"
                onMouseEnter={() => setOpenDropdown(link.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button className="flex items-center gap-1.5 text-primary hover:text-accent transition-colors font-medium cursor-pointer text-[15px]">
                  <span>{link.label}</span>
                  <motion.svg
                    animate={{ rotate: openDropdown === link.label ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="w-2.5 h-1.5"
                    width="12"
                    height="8"
                    viewBox="0 0 12 8"
                    fill="none"
                  >
                    <path
                      d="M1 1L6 7L11 1"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </motion.svg>
                </button>
                <AnimatePresence>
                  {openDropdown === link.label && link.dropdown && (
                    <motion.div
                      initial={{ opacity: 0, y: -8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -8, scale: 0.96 }}
                      transition={{ duration: 0.15 }}
                      className="absolute top-full left-1/2 -translate-x-1/2 w-52 bg-white border border-border/30 rounded-2xl shadow-xl shadow-black/5 p-1.5 space-y-0.5 z-50 mt-1"
                    >
                      {link.dropdown.map((item) => (
                        <Link
                          key={item.label}
                          href={item.href}
                          className="block w-full text-left px-4 py-2.5 text-sm font-medium text-primary rounded-xl hover:bg-accent hover:text-white transition-colors"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link
                key={link.href}
                href={link.href!}
                className="text-primary hover:text-accent transition-colors font-medium py-2 text-[15px] relative group"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full" />
              </Link>
            ),
          )}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Desktop Search Bar */}
          <div ref={searchRef} className="relative hidden md:block">
            <form
              onSubmit={handleDesktopSearch}
              className="flex items-center bg-gray-50 hover:bg-gray-100 transition-colors border border-gray-200 rounded-full px-4 py-1.5 w-60"
            >
              <button type="submit" className="focus:outline-none cursor-pointer text-gray-400 hover:text-accent transition-colors mr-2">
                <Search className="w-4 h-4" strokeWidth={2} />
              </button>
              <input
                ref={desktopInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={handleDesktopKeyDown}
                onFocus={handleSearchFocus}
                placeholder="Search figures..."
                className="bg-transparent text-primary text-xs w-full outline-none placeholder-gray-400"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => { setSearchQuery(""); desktopInputRef.current?.focus() }}
                  className="text-gray-400 hover:text-primary transition-colors cursor-pointer ml-1"
                >
                  <X className="w-3.5 h-3.5" strokeWidth={2} />
                </button>
              )}
            </form>

            {/* Suggestions Dropdown */}
            <AnimatePresence>
              {showSuggestions && suggestions.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: -6, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.96 }}
                  transition={{ duration: 0.12 }}
                  className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-100 rounded-2xl shadow-xl shadow-black/5 z-50 overflow-hidden"
                >
                  <div className="p-1.5 space-y-0.5 max-h-80 overflow-y-auto">
                    {suggestions.map((product) => (
                      <button
                        key={product.id}
                        type="button"
                        onClick={() => handleSuggestionClick(product.id)}
                        className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-gray-50 transition-colors text-left cursor-pointer"
                      >
                        <div className="w-8 h-8 rounded-lg overflow-hidden bg-gray-100 border border-gray-100 flex-shrink-0 relative">
                          <Image src={product.image} alt={product.name} fill className="object-cover" sizes="32px" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-semibold text-primary truncate">{product.name}</p>
                          <p className="text-[10px] text-gray-400">{product.series}</p>
                        </div>
                        <span className="text-[11px] font-bold text-accent flex-shrink-0">৳{product.price.toLocaleString()}</span>
                      </button>
                    ))}
                  </div>
                  <div className="border-t border-gray-50 px-3 py-2">
                    <button
                      type="submit"
                      onClick={handleDesktopSearch}
                      className="w-full text-center text-[11px] font-semibold text-gray-400 hover:text-accent transition-colors cursor-pointer"
                    >
                      View all results for &ldquo;{searchQuery}&rdquo;
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Auth */}
          {!loading && (
            user ? (
              <Link
                href="/profile"
                className="hidden lg:flex p-2.5 text-text-muted hover:text-accent transition-colors rounded-full hover:bg-bg-light"
                aria-label="Profile"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </Link>
            ) : (
              <Link
                href="/login"
                className="hidden lg:inline text-sm text-text-muted hover:text-accent transition-colors font-medium px-3 py-2 rounded-full hover:bg-bg-light"
              >
                Sign In
              </Link>
            )
          )}

          {/* Wishlist */}
          <Link
            href="/wishlist"
            className="hidden lg:flex p-2.5 text-text-muted hover:text-accent transition-colors rounded-full hover:bg-bg-light"
            aria-label="Wishlist"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </Link>

          {/* Cart */}
          <Link
            href="/cart"
            className="relative flex items-center gap-2 bg-accent hover:bg-accent-dark text-white px-4 py-2.5 rounded-full font-semibold transition-all active:scale-[0.97] text-sm"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            <span className="hidden sm:inline">Cart</span>
            <AnimatePresence>
              {cartCount > 0 && (
                <motion.span
                  key={cartCount}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  transition={{ type: "spring", stiffness: 500, damping: 20 }}
                  className="bg-white text-accent text-[10px] font-bold min-w-[18px] h-[18px] rounded-full flex items-center justify-center px-1"
                >
                  {cartCount}
                </motion.span>
              )}
            </AnimatePresence>
          </Link>

          {/* Mobile Hamburger */}
          <button
            className="lg:hidden text-primary p-2.5 cursor-pointer rounded-full hover:bg-bg-light transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden bg-white border-t border-border/30 overflow-hidden"
          >
            <div className="px-4 py-4 space-y-1 max-h-[70vh] overflow-y-auto">
              {/* Search bar */}
              <form onSubmit={handleMobileSearch} className="flex gap-2 mb-4">
                <input
                  type="text"
                  value={mobileSearchQuery}
                  onChange={(e) => setMobileSearchQuery(e.target.value)}
                  onKeyDown={handleMobileKeyDown}
                  placeholder="Search figures..."
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-primary outline-none placeholder-gray-400 focus:border-accent"
                />
                <button type="submit" className="bg-accent hover:bg-accent-dark text-white px-4 rounded-xl transition-all cursor-pointer">
                  <Search className="w-4 h-4" strokeWidth={2.5} />
                </button>
              </form>

              {navLinks.map((link) =>
                "dropdown" in link ? (
                  <div key={link.label}>
                    <button
                      onClick={() => setOpenDropdown(openDropdown === link.label ? null : link.label)}
                      className="w-full flex items-center justify-between text-primary font-medium py-3 text-base cursor-pointer"
                    >
                      {link.label}
                      <motion.svg
                        animate={{ rotate: openDropdown === link.label ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                        className="w-3 h-2"
                        viewBox="0 0 12 8"
                        fill="none"
                      >
                        <path d="M1 1L6 7L11 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                      </motion.svg>
                    </button>
                    <AnimatePresence>
                      {openDropdown === link.label && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <div className="pl-4 pb-2 space-y-1">
                            {link.dropdown?.map((item) => (
                              <Link
                                key={item.label}
                                href={item.href}
                                className="block text-sm text-text-muted hover:text-accent py-2 transition-colors"
                                onClick={() => setMobileOpen(false)}
                              >
                                {item.label}
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href!}
                    className="block text-primary hover:text-accent font-medium py-3 text-base transition-colors"
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </Link>
                ),
              )}
              <div className="border-t border-border/30 pt-3 mt-2 space-y-1">
                {user ? (
                  <>
                    <Link href="/profile" className="block text-primary hover:text-accent font-medium py-2.5" onClick={() => setMobileOpen(false)}>Profile</Link>
                    <Link href="/orders" className="block text-primary hover:text-accent font-medium py-2.5" onClick={() => setMobileOpen(false)}>Orders</Link>
                    <Link href="/wishlist" className="block text-primary hover:text-accent font-medium py-2.5" onClick={() => setMobileOpen(false)}>Wishlist</Link>
                  </>
                ) : (
                  <Link
                    href="/login"
                    className="block text-center bg-accent text-white font-semibold py-3 rounded-xl hover:bg-accent-dark transition-colors"
                    onClick={() => setMobileOpen(false)}
                  >
                    Sign In
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
