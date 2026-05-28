import type { Product } from "@/types/product.types"

export function getProductUrl(product: Product): string {
  return `/products/${product.id}`
}

export function formatPrice(price: number): string {
  return `৳${price.toLocaleString()}`
}

export function isProductOnSale(product: Product): boolean {
  return product.oldPrice !== undefined && product.oldPrice > product.price
}

export function getDiscountPercentage(product: Product): number | null {
  if (!product.oldPrice || product.oldPrice <= product.price) return null
  return Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
}

export function getProductBadge(product: Product): string | null {
  if (product.badge) return product.badge
  if (isProductOnSale(product)) {
    const pct = getDiscountPercentage(product)
    return pct ? `${pct}% OFF` : null
  }
  return null
}

export function groupBySeries(products: Product[]): Record<string, Product[]> {
  return products.reduce(
    (acc, p) => {
      const series = p.series || "Other"
      ;(acc[series] ??= []).push(p)
      return acc
    },
    {} as Record<string, Product[]>,
  )
}
