import "server-only"
import { NextRequest, NextResponse } from "next/server"
import { createAdminClient } from "@/services/supabase/admin"

export async function POST(request: NextRequest) {
  try {
    const { code, subtotal } = await request.json()

    if (!code || typeof code !== "string") {
      return NextResponse.json({ valid: false, error: "Discount code is required" }, { status: 400 })
    }

    const supabase = createAdminClient()
    const { data: discount } = await supabase
      .from("discount_codes")
      .select("*")
      .eq("code", code.toUpperCase())
      .eq("active", true)
      .gte("expiry_date", new Date().toISOString())
      .maybeSingle()

    if (!discount) {
      return NextResponse.json({ valid: false, error: "Invalid or expired discount code" }, { status: 200 })
    }

    const maxUses = (discount as Record<string, unknown>).max_uses
    const usedCount = (discount as Record<string, unknown>).used_count
    if (typeof maxUses === "number" && typeof usedCount === "number" && usedCount >= maxUses) {
      return NextResponse.json({ valid: false, error: "Discount code usage limit reached" }, { status: 200 })
    }

    const discountAmount = subtotal ? Math.round((subtotal * discount.percentage) / 100) : 0

    return NextResponse.json({
      valid: true,
      percentage: discount.percentage,
      discountAmount,
    })
  } catch {
    return NextResponse.json({ valid: false, error: "Failed to validate discount code" }, { status: 500 })
  }
}
