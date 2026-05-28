export interface ApiResponse<T> {
  data: T | null
  error: string | null
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}

export interface PaginatedRequest {
  page?: number
  pageSize?: number
  sort?: string
  order?: "asc" | "desc"
}
