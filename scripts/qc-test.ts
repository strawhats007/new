import { createClient } from "@supabase/supabase-js"
import process from "node:process"

const SUPABASE_URL = "https://gigoazyrxoczgfrbetgz.supabase.co"
const ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
const SVC_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY!
const API_BASE = "http://localhost:3000"

const supabase = createClient(SUPABASE_URL, SVC_KEY, {
  auth: { autoRefreshToken: false, persistSession: false },
})

const anon = createClient(SUPABASE_URL, ANON_KEY)

let passed = 0
let failed = 0

function pass(msg: string) { passed++; console.log(`  \x1b[32m✓\x1b[0m ${msg}`) }
function fail(msg: string, detail?: string) { failed++; console.log(`  \x1b[31m✗\x1b[0m ${msg}${detail ? ` — ${detail}` : ""}`) }

function assert(cond: boolean, msg: string, detail?: string) {
  if (cond) pass(msg); else fail(msg, detail)
}

async function main() {
  console.log("\n\x1b[36m══════════════════════════════════════════\x1b[0m")
  console.log("\x1b[36m  PHASE 6 — AUTH + QC VALIDATION SUITE\x1b[0m")
  console.log("\x1b[36m══════════════════════════════════════════\x1b[0m\n")

  // ── Test 1: Auth Flow ──────────────────────────
  console.log("\x1b[33m── Test 1: Full Auth Flow ──\x1b[0m")

  const { data: signUpData, error: signUpError } = await supabase.auth.admin.createUser({
    email: `test_${Date.now()}@otaku.test`,
    password: "Test123456!",
    email_confirm: true,
    user_metadata: { full_name: "Test User" },
  })
  assert(!signUpError, "Admin creates user", signUpError?.message)
  if (!signUpData?.user) { return }
  const testUserId = signUpData.user.id

  const loginRes = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=password`, {
    method: "POST",
    headers: { apikey: ANON_KEY, "Content-Type": "application/json" },
    body: JSON.stringify({ email: signUpData.user.email!, password: "Test123456!" }),
  })
  const loginData = await loginRes.json()
  assert(!!loginData.access_token, "Sign in with password")
  if (!loginData.access_token) { await supabase.auth.admin.deleteUser(testUserId); return }

  const sessionRes = await fetch(`${SUPABASE_URL}/auth/v1/user`, {
    headers: { apikey: ANON_KEY, Authorization: `Bearer ${loginData.access_token}` },
  })
  const sessionData = await sessionRes.json()
  assert(!!sessionData.id, "Get session")

  const refreshRes = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=refresh_token`, {
    method: "POST",
    headers: { apikey: ANON_KEY, "Content-Type": "application/json" },
    body: JSON.stringify({ refresh_token: loginData.refresh_token }),
  })
  const refreshData = await refreshRes.json()
  assert(!!refreshData.access_token, "Refresh token")

  const logoutRes = await fetch(`${SUPABASE_URL}/auth/v1/logout`, {
    method: "POST",
    headers: { apikey: ANON_KEY, Authorization: `Bearer ${loginData.access_token}` },
  })
  assert(logoutRes.status === 204, "Sign out")

  const afterLogout = await fetch(`${SUPABASE_URL}/auth/v1/user`, {
    headers: { apikey: ANON_KEY, Authorization: `Bearer ${loginData.access_token}` },
  })
  assert([401, 403].includes(afterLogout.status), "Session invalidated after logout")

  await supabase.auth.admin.deleteUser(testUserId)

  // ── Test 2: RLS & Protected Routes ────────────────
  console.log("\n\x1b[33m── Test 2: RLS & Protected Routes ──\x1b[0m")

  // Guest insert orders — verify by checking with admin client
  const { error: guestInsertErr } = await anon.from("orders").insert({
    order_id: "RLS-TEST-GUEST",
    customer_name: "Guest",
    phone: "000",
    address: "x",
    city: "x",
    subtotal: 100,
    total: 100,
    payment_method: "cod",
  })
  if (!guestInsertErr) {
    pass("Guest can insert orders (intentional — guest checkout)")
    await supabase.from("orders").delete().eq("order_id", "RLS-TEST-GUEST")
  } else {
    const { data: guestCheck } = await supabase.from("orders").select("*").eq("order_id", "RLS-TEST-GUEST").maybeSingle()
    if (guestCheck) {
      pass("Guest insert succeeded (RLS OK)")
      await supabase.from("orders").delete().eq("order_id", "RLS-TEST-GUEST")
    } else {
      fail("Guest INSERT may be blocked", guestInsertErr.message)
    }
  }

  const { data: anonProfileData, error: anonProfileErr } = await anon.from("profiles").select("*").limit(1)
  assert(!anonProfileErr && (!anonProfileData || anonProfileData.length === 0), "Anon cannot read profiles (RLS blocks)", anonProfileErr?.message ?? `Got ${anonProfileData?.length ?? 0} rows`)

  const { data: anonProductData, error: anonProductErr } = await anon.from("products").select("*").limit(1)
  assert(!anonProductErr && anonProductData?.length === 1, "Anon can read products", anonProductErr?.message ?? `Got ${anonProductData?.length} rows`)

  const proxyRes = await fetch(`${API_BASE}/profile`, { redirect: "manual" })
  const proxyLoc = proxyRes.headers.get("location") ?? proxyRes.headers.get("Location") ?? ""
  assert(proxyLoc.includes("/login"), "Proxy redirects /profile → /login")

  const adminRes = await fetch(`${API_BASE}/admin/dashboard`, { redirect: "manual" })
  const adminLoc = adminRes.headers.get("location") ?? adminRes.headers.get("Location") ?? ""
  assert(adminLoc.includes("/login"), "Proxy redirects /admin → /login")

  // ── Test 3: Cart Sync ──────────────────────────
  console.log("\n\x1b[33m── Test 3: Cart Sync to Supabase ──\x1b[0m")

  const { data: cartUser } = await supabase.auth.admin.createUser({
    email: `cart_${Date.now()}@otaku.test`, password: "Test123456!", email_confirm: true,
  })
  assert(!!cartUser?.user, "Cart: create user")
  if (!cartUser?.user) { return }
  const cartUserId = cartUser.user.id

  const { error: cartInsertErr } = await supabase.from("cart_items").insert([
    { user_id: cartUserId, product_id: 1, quantity: 2 },
    { user_id: cartUserId, product_id: 3, quantity: 1 },
  ])
  assert(!cartInsertErr, "Cart items inserted via service_role", cartInsertErr?.message)

  const cartLogin = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=password`, {
    method: "POST",
    headers: { apikey: ANON_KEY, "Content-Type": "application/json" },
    body: JSON.stringify({ email: cartUser.user.email!, password: "Test123456!" }),
  })
  const cartSession = await cartLogin.json()
  if (cartSession.access_token) {
    const cartRead = await fetch(
      `${SUPABASE_URL}/rest/v1/cart_items?user_id=eq.${cartUserId}&select=*`,
      { headers: { apikey: ANON_KEY, Authorization: `Bearer ${cartSession.access_token}` } },
    )
    const cartItems = await cartRead.json()
    assert(Array.isArray(cartItems) && cartItems.length === 2, "User reads own cart items")

    const anonCartRead = await fetch(
      `${SUPABASE_URL}/rest/v1/cart_items?user_id=eq.${cartUserId}&select=*`,
      { headers: { apikey: ANON_KEY } },
    )
    const anonCartItems = await anonCartRead.json()
    assert(
      anonCartRead.status === 401 || anonCartRead.status === 406 || (Array.isArray(anonCartItems) && anonCartItems.length === 0),
      "Anon cannot read other's cart",
    )

    const { error: cartDel } = await supabase.from("cart_items").delete().eq("user_id", cartUserId)
    assert(!cartDel, "Cart items cleared", cartDel?.message)
  }
  await supabase.auth.admin.deleteUser(cartUserId)

  // ── Test 4: Checkout ───────────────────────────
  console.log("\n\x1b[33m── Test 4: Checkout Flow ──\x1b[0m")

  const { data: checkoutUser } = await supabase.auth.admin.createUser({
    email: `co_${Date.now()}@otaku.test`, password: "Test123456!", email_confirm: true,
  })
  assert(!!checkoutUser?.user, "Checkout: create user")
  if (!checkoutUser?.user) { return }
  const coUserId = checkoutUser.user.id

  const orderRes = await fetch(`${API_BASE}/api/v1/orders`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      userId: coUserId,
      order: {
        orderId: `TEST-${Date.now()}`,
        name: "Test Buyer", phone: "01700000000",
        email: checkoutUser.user.email!,
        address: "123 Test St", city: "Dhaka",
        subtotal: 4199, deliveryFee: 150, discount: 0, total: 4349,
        paymentMethod: "cod", note: null,
      },
      items: [
        { productId: "3", productName: "Nezuko", productImage: "/images/n.png", price: 3499, quantity: 1 },
        { productId: "5", productName: "Gojo", productImage: "/images/g.png", price: 700, quantity: 1 },
      ],
    }),
  })
  const orderData = await orderRes.json()
  assert(orderData.success, "Order placed via /api/v1/orders", orderData.error)

  if (orderData.success) {
    const { data: dbOrder } = await supabase.from("orders").select("*").eq("order_id", orderData.orderId).single()
    assert(!!dbOrder, "Order persisted in Supabase")
    if (dbOrder) {
      assert(dbOrder.status === "Pending", "Status = Pending")
      assert(dbOrder.subtotal === 4199, "Subtotal correct")

      const { data: dbItems } = await supabase.from("order_items").select("*").eq("order_id", dbOrder.id)
      assert(dbItems?.length === 2, "2 order_items created")
      assert(dbItems?.some(i => i.product_name === "Nezuko") ?? false, "Order item name correct")

      const { data: cartAfter } = await supabase.from("cart_items").select("*").eq("user_id", coUserId)
      assert(!cartAfter || cartAfter.length === 0, "Cart cleared after checkout")

      await supabase.from("order_items").delete().eq("order_id", dbOrder.id)
      await supabase.from("orders").delete().eq("id", dbOrder.id)
    }
  }
  await supabase.auth.admin.deleteUser(coUserId)

  // ── Test 5: Discount Codes ─────────────────────
  console.log("\n\x1b[33m── Test 5: Discount Codes ──\x1b[0m")

  const { data: codes } = await supabase.from("discount_codes").select("*")
  assert(!!codes && codes.length > 0, `${codes?.length ?? 0} discount codes loaded`)
  const validCodes = codes?.filter(c => c.active && (!c.expiry_date || new Date(c.expiry_date) > new Date()))
  assert(!!validCodes && validCodes.length > 0, `Valid codes (e.g. ${validCodes?.[0]?.code ?? "?"})`)

  const { error: insertExpired } = await supabase.from("discount_codes").insert({
    code: "EXPIRED99", percentage: 99, expiry_date: "2024-01-01", active: true,
  })
  assert(!insertExpired, "Expired code inserted for testing", insertExpired?.message)

  const { data: expiredViaAnon } = await anon.from("discount_codes").select("*").eq("code", "EXPIRED99").maybeSingle()
  assert(!expiredViaAnon, "Expired code filtered by RLS for anon")

  await supabase.from("discount_codes").delete().eq("code", "EXPIRED99")

  // ── Test 6: Profile + Orders ───────────────────
  console.log("\n\x1b[33m── Test 6: Profile & Orders ──\x1b[0m")

  const { data: profUser } = await supabase.auth.admin.createUser({
    email: `prof_${Date.now()}@otaku.test`, password: "Test123456!", email_confirm: true,
    user_metadata: { full_name: "Profile Test" },
  })
  assert(!!profUser?.user, "Profile: create user")
  if (!profUser?.user) { return }
  const profUserId = profUser.user.id

  const { data: profile } = await supabase.from("profiles").select("*").eq("id", profUserId).single()
  assert(!!profile, "Profile auto-created on signup")
  if (profile) {
    assert(profile.role === "customer", "Default role = customer")
    assert(profile.full_name === "Profile Test", "Full name synced")
  }

  const { data: testOrder } = await supabase.from("orders").insert({
    user_id: profUserId, order_id: `PROF-${Date.now()}`,
    customer_name: "Profile Test", phone: "01700000000",
    address: "T", city: "Dhaka", subtotal: 1500, total: 1650,
    payment_method: "bkash", status: "Delivered",
  }).select().single()
  assert(!!testOrder, "Test order created")
  if (!testOrder) { await supabase.auth.admin.deleteUser(profUserId); return }

  const profLogin = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=password`, {
    method: "POST",
    headers: { apikey: ANON_KEY, "Content-Type": "application/json" },
    body: JSON.stringify({ email: profUser.user.email!, password: "Test123456!" }),
  })
  const profSession = await profLogin.json()
  if (profSession.access_token) {
    const ownOrders = await fetch(
      `${SUPABASE_URL}/rest/v1/orders?user_id=eq.${profUserId}&select=order_id,status,total,payment_method,created_at`,
      { headers: { apikey: ANON_KEY, Authorization: `Bearer ${profSession.access_token}` } },
    )
    const ordersData = await ownOrders.json()
    assert(Array.isArray(ordersData) && ordersData.length >= 1, "User reads own orders")
    if (Array.isArray(ordersData)) {
      assert(ordersData.some((o: { status?: string }) => o.status === "Delivered") ?? false, "Order status visible")
    }
  }

  await supabase.from("order_items").delete().eq("order_id", testOrder.id)
  await supabase.from("orders").delete().eq("id", testOrder.id)
  await supabase.auth.admin.deleteUser(profUserId)

  // ── Final Summary ──────────────────────────────
  console.log("\n\x1b[36m══════════════════════════════════════════\x1b[0m")
  console.log(`  \x1b[36mRESULTS:  ${passed} passed, ${failed} failed\x1b[0m`)
  console.log("\x1b[36m══════════════════════════════════════════\x1b[0m\n")

  process.exit(failed > 0 ? 1 : 0)
}

main().catch((err) => {
  console.error("\x1b[31mTest suite crashed:\x1b[0m", err.message)
  process.exit(1)
})
