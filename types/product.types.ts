export interface Product {
  id: string
  name: string
  series: string
  price: number
  oldPrice?: number
  image: string
  badge?: string
  scale: string
  material: string
  size: string
  description: string
  stock: number
  inStock: boolean
  category: string
}

export interface ProductFilters {
  series?: string
  category?: string
  minPrice?: number
  maxPrice?: number
  inStock?: boolean
  sort?: "popular" | "newest" | "price_asc" | "price_desc"
}

export interface CartItem {
  product: Product
  quantity: number
}
