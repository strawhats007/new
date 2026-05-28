import { products, getAllSeries } from "@/lib/data/products"
import { ProductCard } from "@/components/product/ProductCard"
import { ShopSidebar } from "@/components/shop/ShopSidebar"
import Link from "next/link"

export default async function SeriesPage({
  searchParams,
}: {
  searchParams: Promise<{ name?: string }>
}) {
  const { name } = await searchParams
  const allSeries = getAllSeries()

  if (!name) {
    return (
      <div className="bg-bg-light py-12">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-8 md:px-16">
          <h1 className="font-heading text-2xl md:text-3xl font-bold mb-8 text-primary">Series</h1>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {allSeries.map((series) => {
              const count = products.filter((p) => p.series === series).length
              return (
                <Link
                  key={series}
                  href={`/series?name=${encodeURIComponent(series)}`}
                  className="bg-white rounded-2xl p-6 text-center shadow-sm hover:shadow-md transition-all border border-gray-100 hover:border-accent hover:-translate-y-1"
                >
                  <h3 className="font-heading font-semibold text-lg mb-1 text-primary">{series}</h3>
                  <p className="text-sm text-text-muted">{count} products</p>
                </Link>
              )
            })}
          </div>
        </div>
      </div>
    )
  }

  const filtered = products.filter((p) => p.series === name)

  return (
    <div className="bg-bg-light py-12">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-8 md:px-16">
        <div className="mb-6">
          <Link href="/series" className="text-sm text-accent hover:underline">
            &larr; All Series
          </Link>
        </div>
        <div className="flex gap-8 items-start">
          <ShopSidebar />
          <div className="flex-1">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
              <h1 className="font-heading font-bold text-2xl text-primary">{name}</h1>
              <p className="text-sm text-text-muted">{filtered.length} products</p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
