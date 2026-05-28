import { createServerClient } from "@supabase/ssr"
import { cookies } from "next/headers"
import type { Database } from "@/types/database.types"

export async function createClient() {
  const cookieStore = await cookies()

  return createServerClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return cookieStore.get(name)?.value
        },
        set(name: string, value: string) {
          try {
            cookieStore.set({ name, value, httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/" })
          } catch {}
        },
        remove(name: string) {
          try {
            cookieStore.set({ name, value: "", maxAge: 0, path: "/" })
          } catch {}
        },
      },
    },
  )
}
