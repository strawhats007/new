"use client"

import { useState } from "react"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { useCartStore } from "@/features/cart/store/cartStore"
import { useWishlistStore } from "@/features/wishlist/store/wishlistStore"
import { useProductStore } from "@/stores/productStore"
import type { Product } from "@/types/product.types"

/* ─── Thumbnails Strip ─── */
function Thumbnails({ images, productName }: { images: string[]; productName: string }) {
  const [active, setActive] = useState(0)

  return (
    <div className="grid grid-cols-5 gap-3">
      {images.map((img, i) => (
        <button
          key={i}
          onClick={() => setActive(i)}
          className={`aspect-square bg-white border-2 rounded-2xl overflow-hidden shadow-xs cursor-pointer transition-all duration-200 focus:outline-none ${
            i === active ? "border-accent shadow-sm scale-[1.02]" : "border-gray-200 hover:border-gray-400"
          }`}
        >
          <Image
            src={img}
            alt={`${productName} Thumb ${i + 1}`}
            width={120}
            height={120}
            className="w-full h-full object-cover"
            draggable={false}
          />
        </button>
      ))}
    </div>
  )
}

/* ─── Info Section: series, stock, rating, price, qty, CTA, wishlist, share ─── */
function InfoSection({ product }: { product: Product }) {
  const router = useRouter()
  const addItem = useCartStore((s) => s.addItem)
  const { items: wishlist, addItem: addWishlist, removeItem: removeWishlist } = useWishlistStore()
  const storeProduct = useProductStore((s) => s.products.find((p) => p.id === product.id))
  const live = storeProduct || product
  const inWishlist = wishlist.some((item) => item.id === product.id)
  const [qty, setQty] = useState(1)
  const [btnText, setBtnText] = useState("Add to Cart")

  const isDiscounted = product.oldPrice && product.oldPrice > product.price
  const savingsPercent = isDiscounted
    ? Math.round(((product.oldPrice! - product.price) / product.oldPrice!) * 100)
    : 0

  function handleAddToCart() {
    for (let i = 0; i < qty; i++) addItem(product)
    setBtnText("✓ Added to Cart!")
    setTimeout(() => setBtnText("Add to Cart"), 2000)
  }

  function handleBuyNow() {
    for (let i = 0; i < qty; i++) addItem(product)
    router.push("/checkout")
  }

  function toggleWishlist() {
    if (inWishlist) removeWishlist(product.id)
    else addWishlist(product)
  }

  function shareProduct(platform: "facebook" | "twitter" | "copy") {
    const url = window.location.href
    const text = `Check out this authentic anime figure on OtakuVaultBD: ${product.name}`
    if (platform === "facebook") {
      window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, "_blank")
    } else if (platform === "twitter") {
      window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, "_blank")
    } else if (platform === "copy") {
      navigator.clipboard.writeText(url)
    }
  }

  const stockText = live.inStock ? `${live.stock} units in stock` : "Out of Stock"
  const stockClass = live.inStock ? "border-emerald-200 bg-emerald-50 text-emerald-600" : "border-red-200 bg-red-50 text-red-500"

  return (
    <>
      {/* Series tag + Stock badge */}
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-bold text-accent uppercase tracking-widest bg-accent/10 px-3 py-1.5 rounded-lg">
          {product.series}
        </span>
        <span className={`text-xs font-bold px-3 py-1 rounded-full border ${stockClass}`}>
          {stockText}
        </span>
      </div>

      {/* Product title */}
      <h1 className="font-heading font-black text-2xl md:text-3xl lg:text-4xl text-primary leading-tight mb-3">
        {product.name}
      </h1>

      {/* Rating stars */}
      <div className="flex items-center gap-1.5 mb-5 text-amber-500">
        <div className="flex">
          {[1, 2, 3, 4, 5].map((s) => (
            <svg key={s} className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
        </div>
        <span className="text-xs text-gray-500 font-semibold">(5.0 / 5 Based on 14 Reviews)</span>
      </div>

      {/* Pricing */}
      <div className="flex items-baseline gap-4 mb-6">
        <span className="text-3xl md:text-4xl font-extrabold text-accent">
          ৳{product.price.toLocaleString()}
        </span>
        {isDiscounted && (
          <>
            <span className="text-lg text-gray-400 line-through">
              ৳{product.oldPrice!.toLocaleString()}
            </span>
            <span className="text-xs font-bold text-sale bg-red-50 border border-red-100 px-2 py-0.5 rounded-md">
              Save {savingsPercent}%
            </span>
          </>
        )}
      </div>

      {/* Short description */}
      <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-6 border-b border-gray-100 pb-6">
        {product.description}
      </p>

      {/* Purchase Controls */}
      <div id="purchaseControlsSection">
        {/* Quantity */}
        <div className="flex items-center gap-4 mb-6">
          <span className="text-sm font-bold text-primary">Quantity:</span>
          <div className="flex items-center border border-gray-200 bg-white rounded-xl h-11">
            <button
              onClick={() => setQty(Math.max(1, qty - 1))}
              disabled={!live.inStock}
              className="w-11 h-full flex items-center justify-center text-primary/80 hover:text-accent font-extrabold transition-colors cursor-pointer select-none disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:text-primary/80"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M18 12H6" />
              </svg>
            </button>
            <input
              type="number"
              value={qty}
              min={1}
              disabled={!live.inStock}
              onChange={(e) => setQty(Math.max(1, parseInt(e.target.value) || 1))}
              className="w-12 h-full text-center font-bold text-sm outline-none border-none pointer-events-none select-none bg-transparent [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none disabled:opacity-40"
            />
            <button
              onClick={() => setQty(qty + 1)}
              disabled={!live.inStock}
              className="w-11 h-full flex items-center justify-center text-primary/80 hover:text-accent font-extrabold transition-colors cursor-pointer select-none disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:text-primary/80"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m6-6H6" />
              </svg>
            </button>
          </div>
        </div>

        {/* Add to Cart + Buy Now */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <button
            onClick={handleAddToCart}
            disabled={!live.inStock}
            className="flex-1 border-2 border-accent text-accent hover:bg-accent/5 hover:-translate-y-[2px] active:translate-y-0 py-3.5 rounded-2xl font-bold text-sm transition-all duration-200 cursor-pointer text-center disabled:border-gray-200 disabled:text-gray-400 disabled:bg-gray-50 disabled:hover:bg-gray-50 disabled:hover:-translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {live.inStock ? btnText : "Out of Stock"}
          </button>
          <button
            onClick={handleBuyNow}
            disabled={!live.inStock}
            className="flex-[1.5] bg-accent hover:bg-accent-dark text-white hover:scale-[1.02] hover:-translate-y-[2px] active:translate-y-0 py-3.5 rounded-2xl font-bold text-sm shadow-md shadow-accent/15 transition-all duration-200 cursor-pointer text-center disabled:bg-gray-200 disabled:text-gray-400 disabled:shadow-none disabled:hover:scale-100 disabled:hover:-translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {live.inStock ? "Buy Now" : "Unavailable"}
          </button>
        </div>
      </div>

      {/* Wishlist + Share */}
      <div className="flex items-center justify-between border-t border-gray-100 pt-6 mt-4">
        <button
          onClick={toggleWishlist}
          className="flex items-center gap-2 text-primary hover:text-accent transition-colors font-semibold text-sm cursor-pointer"
        >
          <svg
            className="w-5 h-5"
            fill={inWishlist ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
          <span>{inWishlist ? "Added in Wishlist" : "Add to Wishlist"}</span>
        </button>

        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold text-gray-400">Share:</span>
          <div className="flex gap-2">
            <button
              onClick={() => shareProduct("facebook")}
              className="w-8 h-8 rounded-full border border-gray-200 hover:border-accent hover:bg-accent/5 flex items-center justify-center text-gray-400 hover:text-accent transition-all cursor-pointer"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </button>
            <button
              onClick={() => shareProduct("twitter")}
              className="w-8 h-8 rounded-full border border-gray-200 hover:border-accent hover:bg-accent/5 flex items-center justify-center text-gray-400 hover:text-accent transition-all cursor-pointer"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
              </svg>
            </button>
            <button
              onClick={() => shareProduct("copy")}
              className="w-8 h-8 rounded-full border border-gray-200 hover:border-accent hover:bg-accent/5 flex items-center justify-center text-gray-400 hover:text-accent transition-all cursor-pointer"
              title="Copy Link"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

/* ─── Tabs: Description / Specifications / Shipping ─── */
function Tabs({ product }: { product: Product }) {
  const [active, setActive] = useState<"description" | "specifications" | "shipping">("description")

  const tabs = [
    { id: "description" as const, label: "Description" },
    { id: "specifications" as const, label: "Specifications" },
    { id: "shipping" as const, label: "Shipping & Returns" },
  ]

  return (
    <div className="border-t border-gray-200 pt-12 mb-16">
      {/* Tab headers */}
      <div className="flex border-b border-gray-200 mb-8 overflow-x-auto scrollbar-hide">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setActive(t.id)}
            className={`py-4 px-6 font-heading font-bold text-sm md:text-base border-b-2 cursor-pointer focus:outline-none whitespace-nowrap transition-all duration-200 ${
              active === t.id ? "border-accent text-accent" : "border-transparent text-gray-500 hover:text-primary"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="bg-white rounded-3xl p-6 md:p-10 border border-gray-100 shadow-sm min-h-[220px]">
        {/* Description */}
        {active === "description" && (
          <div className="space-y-6">
            <h3 className="font-heading font-bold text-xl text-primary mb-2">Product Story & Highlights</h3>
            <p className="text-gray-600 text-sm md:text-base leading-relaxed">
              Experience the ultimate artistic detail with <strong>{product.name}</strong>, officially licensed from the universe of <strong>{product.series}</strong>. Designed in premium material, this collector item stands at a detailed height of <strong>{product.size || "approx. 20cm"}</strong>, and is scaled meticulously at <strong>{product.scale || "1/7 scale"}</strong> to display authentic features and vibrant color shading.
              <br /><br />
              This fully assembled action masterpiece captures the defining character features perfectly. Features official licensing tags, perfect packaging materials, and double safety seals to guarantee retail packaging integrity upon delivery at your doorstep in Bangladesh.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
              <div className="bg-bg-light p-5 rounded-2xl border border-gray-100">
                <h4 className="font-heading font-bold text-primary text-sm uppercase tracking-wider mb-2">Authentic Licensing</h4>
                <p className="text-xs text-gray-500">Every single package features an official 3D licensing holo-seal, direct from official production lines in Tokyo, Japan.</p>
              </div>
              <div className="bg-bg-light p-5 rounded-2xl border border-gray-100">
                <h4 className="font-heading font-bold text-primary text-sm uppercase tracking-wider mb-2">Paint Quality</h4>
                <p className="text-xs text-gray-500">Featuring professional grading matte paint finishes with gradient shadow tones to enhance dramatic display aesthetics.</p>
              </div>
            </div>
          </div>
        )}

        {/* Specifications */}
        {active === "specifications" && (
          <div>
            <h3 className="font-heading font-bold text-xl text-primary mb-6">Technical Specifications</h3>
            <div className="overflow-hidden border border-gray-100 rounded-2xl">
              <table className="w-full text-sm text-left">
                <tbody>
                  {[
                    ["Anime/Series", product.series],
                    ["Scale Category", product.scale || "1/7 Standard Scale"],
                    ["Dimensions (Height)", product.size || "approx. 22cm"],
                    ["Product Material", product.material || "PVC/ABS Plastic"],
                    ["Figure Category", product.category || "Collectible Figure"],
                    ["Authenticity", "100% Genuine Imported Licensed product"],
                  ].map(([label, value], i) => (
                    <tr key={i} className={i % 2 === 0 ? "bg-gray-50 border-b border-gray-100" : "border-b border-gray-100"}>
                      <td className="px-6 py-4 font-bold text-primary w-1/3">{label}</td>
                      <td className="px-6 py-4 text-gray-600">{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Shipping */}
        {active === "shipping" && (
          <div className="space-y-4">
            <h3 className="font-heading font-bold text-xl text-primary mb-2">Delivery & Return Information</h3>
            <div className="space-y-4 text-gray-600 text-sm md:text-base leading-relaxed">
              <p><strong>Bangladesh Delivery:</strong> We offer shipping services all over Bangladesh. Orders inside Dhaka city are delivered within 1-2 working days, while outside Dhaka deliveries take 3-5 working days via reliable courier services.</p>
              <p><strong>Packaging:</strong> All figures are packed in premium thick bubble wraps and high-grade hard carton boxes to prevent damage during shipping. We guarantee retail box integrity.</p>
              <p><strong>Returns:</strong> If your product arrives damaged or possesses a major manufacture defect, notify us within 7 days of delivery. We offer full replacements or refunds upon evaluation.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export { Thumbnails, InfoSection, Tabs }
