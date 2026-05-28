import { createClient } from "@/services/supabase/client"

export async function syncCartToSupabase(userId: string, items: { productId: string; quantity: number }[]) {
  const supabase = createClient()

  await supabase.from("cart_items").delete().eq("user_id", userId)

  if (items.length === 0) return

  const { error } = await supabase.from("cart_items").insert(
    items.map((item) => ({
      user_id: userId,
      product_id: parseInt(item.productId),
      quantity: item.quantity,
    })),
  )
  if (error) throw error
}

export async function fetchCartFromSupabase(userId: string) {
  const supabase = createClient()
  const { data } = await supabase
    .from("cart_items")
    .select("product_id, quantity")
    .eq("user_id", userId)
  return (data ?? []).map((item) => ({
    productId: String(item.product_id),
    quantity: item.quantity,
  }))
}
