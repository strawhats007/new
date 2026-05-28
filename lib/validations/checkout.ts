import { z } from "zod"

export const checkoutSchema = z.object({
  customer_name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email").optional().or(z.literal("")),
  phone: z.string().min(10, "Valid phone number required"),
  address: z.string().min(5, "Address must be at least 5 characters"),
  city: z.string().min(2, "City is required"),
  payment_method: z.enum(["bkash", "nagad", "cod", "card"]),
  note: z.string().optional(),
})

export type CheckoutInput = z.infer<typeof checkoutSchema>
