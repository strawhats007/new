import { products } from "@/lib/data/products"
import { ProductGrid } from "@/components/product/ProductGrid"

export default function ProductsPage() {
  return (
    <div className="mx-auto max-w-[1600px] px-6 md:px-16 py-8">
      <h1 className="font-heading text-2xl md:text-3xl font-bold mb-8">All Products</h1>
      <ProductGrid products={products} />
    </div>
  )
}
