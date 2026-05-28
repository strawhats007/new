import { useMemo } from "react"
import type { Product, ProductFilters } from "@/types/product.types"

export function useFilteredProducts(
  products: Product[],
  filters: ProductFilters,
): Product[] {
  return useMemo(() => {
    let result = [...products]

    if (filters.series && filters.series !== "all") {
      result = result.filter(
        (p) => p.series.toLowerCase() === filters.series!.toLowerCase(),
      )
    }

    if (filters.category) {
      result = result.filter(
        (p) => p.category.toLowerCase() === filters.category!.toLowerCase(),
      )
    }

    if (filters.minPrice !== undefined) {
      result = result.filter((p) => p.price >= filters.minPrice!)
    }

    if (filters.maxPrice !== undefined) {
      result = result.filter((p) => p.price <= filters.maxPrice!)
    }

    if (filters.inStock !== undefined) {
      result = result.filter((p) => p.inStock === filters.inStock)
    }

    if (filters.sort) {
      result.sort((a, b) => {
        switch (filters.sort) {
          case "price_asc":
            return a.price - b.price
          case "price_desc":
            return b.price - a.price
          default:
            return 0
        }
      })
    }

    return result
  }, [products, filters])
}
