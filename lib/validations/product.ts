import { z } from "zod"

export const productSchema = z.object({
  name: z.string().min(1, "Name is required"),
  slug: z.string().min(1, "Slug is required"),
  description: z.string().optional(),
  price: z.number().positive("Price must be positive"),
  stock: z.number().int().nonnegative().optional(),
  series: z.string().optional(),
  scale: z.string().optional(),
  category: z.string().optional(),
  image: z.string().url("Must be a valid URL").optional(),
  is_featured: z.boolean().optional(),
  is_new_arrival: z.boolean().optional(),
})

export type ProductInput = z.infer<typeof productSchema>
