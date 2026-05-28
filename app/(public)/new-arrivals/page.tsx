import { products } from "@/lib/data/products"
import { ProductCard } from "@/components/product/ProductCard"
import Link from "next/link"

const tagFilters = [
  { key: "all", label: "All" },
  { key: "new", label: "New" },
  { key: "hot", label: "Hot" },
  { key: "discount", label: "Discount" },
  { key: "upcoming", label: "Pre-order" },
]

export default async function NewArrivalsPage({
  searchParams,
}: {
  searchParams: Promise<{ tag?: string }>
}) {
  const { tag } = await searchParams
  const activeTag = tag || "all"
  let filtered = products.filter((p) => p.badge)

  if (tag && tag !== "all") {
    filtered = filtered.filter((p) => {
      const badge = (p.badge ?? "").toLowerCase()
      if (tag === "new") return badge === "new"
      if (tag === "hot") return badge === "hot"
      if (tag === "discount") return badge.includes("%")
      if (tag === "upcoming") return badge === "pre-order"
      return true
    })
  }

  return (
    <div className="bg-bg-light py-12">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-8 md:px-16">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <h1 className="font-heading font-bold text-xl sm:text-2xl text-primary">New Arrivals</h1>
          <p className="text-sm text-text-muted">{filtered.length} products</p>
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {tagFilters.map((t) => {
            const isActive = activeTag === t.key
            const href = t.key === "all" ? "/new-arrivals" : `/new-arrivals?tag=${t.key}`
            return (
              <Link
                key={t.key}
                href={href}
                className={`px-5 py-3 rounded-full text-sm font-semibold transition-all cursor-pointer ${
                  isActive
                    ? "bg-accent text-white shadow-md"
                    : "bg-white text-gray-600 border border-gray-200 hover:border-accent hover:text-accent"
                }`}
              >
                {t.label}
              </Link>
            )
          })}
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-16 text-text-muted">
            <p className="font-semibold">No products found</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
