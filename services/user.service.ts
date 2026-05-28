import "server-only"
import { createAdminClient } from "@/services/supabase/admin"

export async function getUserRole(userId: string): Promise<string | null> {
  const supabase = createAdminClient()
  const { data } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", userId)
    .single()
  return data?.role ?? null
}

export async function getProfile(userId: string) {
  const supabase = createAdminClient()
  const { data } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", userId)
    .single()
  return data
}
