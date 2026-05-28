import "server-only"
import { NextRequest, NextResponse } from "next/server"
import { createServerClient } from "@supabase/ssr"
import { createAdminClient } from "@/services/supabase/admin"

export const dynamic = "force-dynamic"

export async function GET(request: NextRequest) {
  try {
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          get(name: string) {
            return request.cookies.get(name)?.value
          },
          set() {},
          remove() {},
        },
      },
    )

    const { data: { session } } = await supabase.auth.getSession()
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { data: profile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", session.user.id)
      .maybeSingle()

    const isAdmin = profile?.role === "admin"
    const adminClient = createAdminClient()

    let query = adminClient
      .from("orders")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(20)

    if (!isAdmin) {
      query = query.eq("user_id", session.user.id)
    }

    const { data } = await query
    return NextResponse.json({ data: data ?? [] })
  } catch {
    return NextResponse.json({ data: [] })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { items, order, userId, discountCode } = body

    const supabase = createAdminClient()

    if (discountCode) {
      await supabase
        .from("discount_codes")
        .select("percentage")
        .eq("code", discountCode)
        .eq("active", true)
        .gte("expiry_date", new Date().toISOString())
        .maybeSingle()
    }

    let computedSubtotal = 0
    const validatedItems: Array<{
      product_id: number
      product_name: string
      product_image: string
      price: number
      quantity: number
    }> = []

    if (!Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ error: "Cart is empty" }, { status: 400 })
    }

    for (const item of items) {
      if (!item.productId || !item.productImage || !item.quantity || item.quantity < 1) {
        return NextResponse.json({ error: "Invalid item data" }, { status: 400 })
      }

      const { data: product } = await supabase
        .from("products")
        .select("price, name")
        .eq("id", parseInt(item.productId))
        .maybeSingle()

      if (!product) {
        return NextResponse.json({ error: `Product not found: ${item.productName ?? item.productId}` }, { status: 400 })
      }

      const expectedPrice = Number(product.price)
      const clientPrice = Number(item.price)
      if (Math.abs(clientPrice - expectedPrice) > 0.01) {
        return NextResponse.json({ error: `Price mismatch for ${product.name}` }, { status: 400 })
      }

      computedSubtotal += expectedPrice * item.quantity
      validatedItems.push({
        product_id: parseInt(item.productId),
        product_name: product.name,
        product_image: item.productImage,
        price: expectedPrice,
        quantity: item.quantity,
      })
    }

    const clientSubtotal = Number(order.subtotal)
    if (Math.abs(computedSubtotal - clientSubtotal) > 1) {
      return NextResponse.json({ error: "Subtotal mismatch" }, { status: 400 })
    }

    const { data: createdOrder, error: orderError } = await supabase
      .from("orders")
      .insert({
        user_id: userId ?? null,
        order_id: order.orderId,
        customer_name: order.name,
        phone: order.phone,
        email: order.email ?? null,
        address: order.address,
        city: order.city,
        subtotal: computedSubtotal,
        delivery_fee: order.deliveryFee,
        discount: order.discount,
        total: order.total,
        payment_method: order.paymentMethod,
        note: order.note || null,
        status: "Pending",
      })
      .select()
      .single()

    if (orderError) {
      return NextResponse.json({ error: orderError.message }, { status: 500 })
    }

    const orderItems = validatedItems.map((item) => ({
      order_id: createdOrder.id,
      ...item,
    }))

    const { error: itemsError } = await supabase.from("order_items").insert(orderItems)
    if (itemsError) {
      return NextResponse.json({ error: itemsError.message }, { status: 500 })
    }

    if (userId) {
      await supabase.from("cart_items").delete().eq("user_id", userId)
    }

    return NextResponse.json({ success: true, orderId: createdOrder.order_id })
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 })
  }
}
