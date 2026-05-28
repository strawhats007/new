import "server-only"
import { createAdminClient } from "@/services/supabase/admin"
import type { Database } from "@/types/database.types"

type OrderInsert = Database["public"]["Tables"]["orders"]["Insert"]
type OrderItemInsert = Database["public"]["Tables"]["order_items"]["Insert"]

export async function createOrder(order: OrderInsert) {
  const supabase = createAdminClient()
  const { data, error } = await supabase
    .from("orders")
    .insert(order)
    .select()
    .single()
  if (error) throw error
  return data
}

export async function createOrderItems(items: OrderItemInsert[]) {
  const supabase = createAdminClient()
  const { error } = await supabase.from("order_items").insert(items)
  if (error) throw error
}

export async function clearUserCart(userId: string) {
  const supabase = createAdminClient()
  const { error } = await supabase.from("cart_items").delete().eq("user_id", userId)
  if (error) throw error
}

export async function getAllOrders() {
  const supabase = createAdminClient()
  const { data } = await supabase
    .from("orders")
    .select("*")
    .order("created_at", { ascending: false })
  return data ?? []
}

export async function getUserOrders(userId: string) {
  const supabase = createAdminClient()
  const { data } = await supabase
    .from("orders")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false })
  return data ?? []
}

export async function getOrderDetails(orderId: string) {
  const supabase = createAdminClient()
  const { data: order } = await supabase
    .from("orders")
    .select("*")
    .eq("id", orderId)
    .single()

  if (order) {
    const { data: items } = await supabase
      .from("order_items")
      .select("*")
      .eq("order_id", orderId)
    return { ...order, items: items ?? [] }
  }
  return null
}
