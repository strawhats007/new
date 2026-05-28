import "server-only"
import { createAdminClient } from "@/services/supabase/admin"

export async function getAllProducts() {
  const supabase = createAdminClient()
  const { data } = await supabase.from("products").select("*").order("id", { ascending: true })
  return data ?? []
}
