import { NextRequest, NextResponse } from "next/server"
import { createServerClient } from "@supabase/ssr"
import { cookies } from "next/headers"

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const code = searchParams.get("code")

  if (!code) {
    return NextResponse.redirect(new URL("/login?error=auth_callback_failed", request.url))
  }

  try {
    const cookieStore = await cookies()

    const supabase = createServerClient(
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

    const { error } = await supabase.auth.exchangeCodeForSession(code)

    if (error) {
      return NextResponse.redirect(new URL("/login?error=auth_callback_failed", request.url))
    }

    return NextResponse.redirect(new URL("/profile", request.url))
  } catch {
    return NextResponse.redirect(new URL("/login?error=auth_callback_failed", request.url))
  }
}
