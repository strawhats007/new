"use client"

import { useState } from "react"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { useCartStore } from "@/features/cart/store/cartStore"
import { useAuth } from "@/features/auth"

const DELIVERY_FEE = 150

const paymentMethods = [
  { id: "bkash", label: "bKash Personal", sub: "Direct mobile payment", color: "bg-pink-50 border-pink-100 text-pink-600" },
  { id: "nagad", label: "Nagad Personal", sub: "Direct mobile payment", color: "bg-orange-50 border-orange-100 text-orange-600" },
  { id: "card", label: "Credit / Debit Card", sub: "Visa, MasterCard, AMEX", color: "bg-blue-50 border-blue-100 text-blue-600" },
  { id: "cod", label: "Cash on Delivery", sub: "Pay cash upon delivery", color: "bg-gray-50 border-gray-100 text-gray-600" },
] as const

function generateOrderId(): string {
  const bytes = new Uint8Array(4)
  crypto.getRandomValues(bytes)
  const hex = Array.from(bytes).map((b) => b.toString(16).padStart(2, "0")).join("").toUpperCase()
  return "OV-" + hex
}

export function CheckoutForm() {
  const router = useRouter()
  const { user } = useAuth()
  const { items, totalPrice, clearCart, setDiscount, discountPercent } = useCartStore()
  const subtotal = items.reduce((s, i) => s + i.product.price * i.quantity, 0)
  const total = totalPrice()
  const discountAmount = subtotal - total
  const grandTotal = total + DELIVERY_FEE

  const [step, setStep] = useState(2)
  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    email: user?.email || "",
  })
  const [payment, setPayment] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState("")
  const [orderId, setOrderId] = useState("")
  const [couponCode, setCouponCode] = useState("")
  const [couponStatus, setCouponStatus] = useState<"idle" | "valid" | "invalid" | "checking">("idle")

  if (items.length === 0 && step !== 4) {
    router.replace("/cart")
    return null
  }

  if (step === 4) {
    return (
      <div className="mx-auto max-w-[1600px] px-8 md:px-16 pt-[110px] pb-24">
        <div className="max-w-xl mx-auto">
          <div className="bg-white border border-gray-100 rounded-3xl p-12 shadow-sm text-center space-y-6">
            <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-10 h-10 text-green-500" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h2 className="text-3xl font-heading font-extrabold text-primary tracking-tight">Congratulations!</h2>
            <p className="text-gray-500 text-sm max-w-sm mx-auto leading-relaxed">
              Your order has been placed successfully. Thank you for choosing OtakuVaultBD for your collection!
            </p>
            <div className="bg-gray-50 rounded-2xl p-4 inline-block px-8 border border-gray-100">
              <span className="text-xs text-gray-400 font-bold uppercase tracking-wider block">Order Number</span>
              <span className="text-primary font-heading font-extrabold text-lg mt-0.5 block">#{orderId}</span>
            </div>
            <div className="pt-6">
              <button
                onClick={() => { clearCart(); router.push("/shop") }}
                className="w-full bg-accent hover:bg-accent-dark text-white py-4 rounded-xl font-bold transition-all hover:scale-[1.01] shadow-lg shadow-accent/20 cursor-pointer text-sm"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  const handleSubmitAddress = (e: React.FormEvent) => {
    e.preventDefault()
    setStep(3)
  }

  const handleCompleteOrder = async () => {
    if (!payment) {
      setError("Please select a payment method")
      return
    }
    setSubmitting(true)
    setError("")

    try {
      const oid = generateOrderId()
      setOrderId(oid)

      const res = await fetch("/api/v1/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: user?.id ?? null,
          order: {
            orderId: oid,
            name: form.name,
            phone: form.phone,
            email: form.email,
            address: form.address,
            city: form.city,
            subtotal,
            deliveryFee: DELIVERY_FEE,
            discount: discountAmount,
            total: grandTotal,
            paymentMethod: payment,
            note: null,
          },
          couponCode: couponCode.trim() || null,
          items: items.map((i) => ({
            productId: i.product.id,
            productName: i.product.name,
            productImage: i.product.image,
            price: i.product.price,
            quantity: i.quantity,
          })),
        }),
      })

      const data = await res.json()
      if (!res.ok) throw new Error(data.error ?? "Failed to place order")

      clearCart()
      setStep(4)
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setSubmitting(false)
    }
  }

  const applyCoupon = async () => {
    if (!couponCode.trim()) return
    setCouponStatus("checking")

    try {
      const res = await fetch("/api/v1/discount/validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: couponCode.trim(), subtotal }),
      })

      const data = await res.json()

      if (data.valid) {
        setDiscount(data.percentage)
        setCouponStatus("valid")
      } else {
        setDiscount(0)
        setCouponStatus("invalid")
      }
    } catch {
      setDiscount(0)
      setCouponStatus("invalid")
    }
  }

  const update = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [field]: e.target.value }))

  const steps = [
    { num: 1, label: "Cart" },
    { num: 2, label: "Address" },
    { num: 3, label: "Payment" },
    { num: 4, label: "Success" },
  ]

  function StepCircle({ s }: { s: (typeof steps)[number] }) {
    const isCompleted = step > s.num
    const isActive = step === s.num

    if (isCompleted) {
      return (
        <div className="flex flex-col items-center">
          <div className="w-10 h-10 rounded-full bg-accent border-2 border-accent text-white flex items-center justify-center font-bold text-sm transition-all duration-300">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
            </svg>
          </div>
          <span className="text-xs font-bold text-accent mt-2">{s.label}</span>
        </div>
      )
    }

    if (isActive) {
      return (
        <div className="flex flex-col items-center">
          <div className="w-10 h-10 rounded-full bg-white border-2 border-accent text-accent flex items-center justify-center font-bold text-sm transition-all duration-300">
            {s.num}
          </div>
          <span className="text-xs font-bold text-accent mt-2">{s.label}</span>
        </div>
      )
    }

    return (
      <div className="flex flex-col items-center">
        <div className="w-10 h-10 rounded-full bg-white border-2 border-gray-200 text-gray-400 flex items-center justify-center font-bold text-sm transition-all duration-300">
          {s.num}
        </div>
        <span className="text-xs font-semibold text-gray-400 mt-2">{s.label}</span>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-[1600px] px-8 md:px-16 pt-[110px] pb-24">
      {/* Stepper */}
      <div className="w-full max-w-xl mx-auto mb-16 relative px-4">
        <div className="absolute top-5 left-8 right-8 h-0.5 bg-gray-200 z-0" />
        <div
          className="absolute top-5 left-8 h-0.5 bg-accent z-0 transition-all duration-500 ease-in-out"
          style={{ width: `${((step - 1) / 3) * 100}%` }}
        />
        <div className="flex items-center justify-between relative z-10">
          {steps.map((s) => (
            <StepCircle key={s.num} s={s} />
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-10 items-start">
        {/* Left: Step content */}
        <div className="lg:col-span-2">
          {/* Step 2: Address */}
          {step === 2 && (
            <div className="bg-white border border-gray-100 rounded-3xl p-8 shadow-sm space-y-6">
              <h2 className="font-heading font-bold text-xl text-primary tracking-tight">Delivery Address</h2>
              <form onSubmit={handleSubmitAddress} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2 space-y-2">
                  <label className="block text-xs font-bold text-primary tracking-wider uppercase">Full Name*</label>
                  <input
                    required
                    value={form.name}
                    onChange={update("name")}
                    placeholder="e.g. Tanvir Rahman"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3.5 outline-none focus:border-accent text-sm font-semibold transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-primary tracking-wider uppercase">Phone Number*</label>
                  <input
                    required
                    type="tel"
                    value={form.phone}
                    onChange={update("phone")}
                    placeholder="e.g. +880 1712-345678"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3.5 outline-none focus:border-accent text-sm font-semibold transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-primary tracking-wider uppercase">Email Address*</label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={update("email")}
                    placeholder="e.g. tanvir@gmail.com"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3.5 outline-none focus:border-accent text-sm font-semibold transition-all"
                  />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="block text-xs font-bold text-primary tracking-wider uppercase">Street Address*</label>
                  <input
                    required
                    value={form.address}
                    onChange={update("address")}
                    placeholder="House number, road number, apartment or block details"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3.5 outline-none focus:border-accent text-sm font-semibold transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-primary tracking-wider uppercase">City*</label>
                  <input
                    required
                    value={form.city}
                    onChange={update("city")}
                    placeholder="e.g. Dhaka"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3.5 outline-none focus:border-accent text-sm font-semibold transition-all"
                  />
                </div>
                <div className="md:col-span-2 pt-4">
                  <button
                    type="submit"
                    className="w-full bg-accent hover:bg-accent-dark text-white py-4 rounded-xl font-bold transition-all hover:scale-[1.01] shadow-lg shadow-accent/20 cursor-pointer text-sm"
                  >
                    Continue to Payment
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Step 3: Payment */}
          {step === 3 && (
            <div className="bg-white border border-gray-100 rounded-3xl p-8 shadow-sm space-y-6">
              <h2 className="font-heading font-bold text-xl text-primary tracking-tight">Select Payment Method</h2>

              {error && (
                <div className="bg-red-50 text-red-600 text-sm rounded-xl px-4 py-3">{error}</div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {paymentMethods.map((pm) => {
                  const selected = payment === pm.id
                  return (
                    <label
                      key={pm.id}
                      className={`flex items-center justify-between p-5 border rounded-2xl cursor-pointer hover:bg-gray-50/50 transition-all select-none relative group ${
                        selected ? "border-accent bg-accent/5" : "border-gray-200"
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        value={pm.id}
                        checked={selected}
                        onChange={(e) => { setPayment(e.target.value); setError("") }}
                        className="sr-only"
                      />
                      <div className="flex items-center gap-3">
                        <div className={`w-11 h-11 rounded-xl ${pm.color} flex items-center justify-center font-bold text-xs tracking-tight`}>
                          {pm.id === "bkash" ? "bKash" : pm.id === "nagad" ? "Nagad" : pm.id === "card" ? "Card" : "COD"}
                        </div>
                        <div className="text-left">
                          <p className="font-bold text-sm text-primary">{pm.label}</p>
                          <p className="text-[11px] text-gray-400">{pm.sub}</p>
                        </div>
                      </div>
                      <div className="w-5 h-5 rounded-full border flex items-center justify-center group-hover:border-accent transition-colors"
                        style={{ borderColor: selected ? "#d8532e" : undefined }}
                      >
                        <div
                          className="w-2.5 h-2.5 rounded-full bg-accent transition-transform duration-200"
                          style={{ transform: selected ? "scale(1)" : "scale(0)" }}
                        />
                      </div>
                    </label>
                  )
                })}
              </div>

              <div className="pt-6 flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => setStep(2)}
                  className="flex-1 bg-white hover:bg-gray-50 text-primary border border-gray-200 py-4 rounded-xl font-bold transition-all cursor-pointer text-sm shadow-sm"
                >
                  Back to Address
                </button>
                <button
                  onClick={handleCompleteOrder}
                  disabled={submitting}
                  className="flex-1 bg-accent hover:bg-accent-dark disabled:bg-gray-300 disabled:cursor-not-allowed text-white py-4 rounded-xl font-bold transition-all hover:scale-[1.01] shadow-lg shadow-accent/20 cursor-pointer text-sm"
                >
                  {submitting ? "Processing..." : "Complete Order"}
                </button>
              </div>
            </div>
          )}

          {/* Step 4: Success - handled above */}
        </div>

        {/* Right: Payment Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white border border-gray-100 rounded-3xl p-8 shadow-sm space-y-6 sticky top-[95px]">
            <h2 className="font-heading font-bold text-xl text-primary border-b border-gray-100 pb-4 tracking-tight">
              Payment Summary
            </h2>

            <div className="space-y-4 text-sm font-medium text-gray-500 border-b border-gray-100 pb-6">
              <div className="flex justify-between items-center">
                <span>Subtotal</span>
                <span className="text-primary font-bold text-base">৳{subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Delivery Fee</span>
                <span className="text-primary font-bold text-base">৳{DELIVERY_FEE}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between items-center text-green-600 bg-green-50/50 border border-green-100 p-3 rounded-xl">
                  <span className="flex items-center gap-1.5 font-bold">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9.568 3H5.25A2.25 2.25 0 003 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581a1.44 1.44 0 002.036 0l4.319-4.319a1.44 1.44 0 000-2.036l-9.581-9.581a1.44 1.44 0 00-1.036-.423zM5.25 7.5h.008v.008H5.25V7.5z" />
                    </svg>
                    <span>{discountPercent}% Coupon Applied</span>
                  </span>
                  <span className="font-bold">-৳{discountAmount.toLocaleString()}</span>
                </div>
              )}
            </div>

            {/* Coupon */}
            <div className="space-y-3 pb-6 border-b border-gray-100">
              <label className="block text-xs font-bold text-primary tracking-wider uppercase">Have a Coupon?</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={couponCode}
                  onChange={(e) => { setCouponCode(e.target.value); setCouponStatus("idle") }}
                  placeholder="e.g. OTAKU20"
                  className="flex-grow border border-gray-200 rounded-xl px-4 py-2.5 outline-none focus:border-accent text-sm font-semibold uppercase tracking-wider transition-all"
                  disabled={couponStatus === "checking"}
                />
                <button
                  type="button"
                  onClick={applyCoupon}
                  disabled={couponStatus === "checking" || !couponCode.trim()}
                  className="bg-primary hover:bg-accent text-white px-5 py-2.5 rounded-xl font-bold transition-all text-sm cursor-pointer whitespace-nowrap disabled:opacity-50"
                >
                  {couponStatus === "checking" ? "..." : "Apply"}
                </button>
              </div>
              {couponStatus === "valid" && (
                <p className="text-xs font-semibold text-green-600">Coupon applied successfully! {discountPercent}% off</p>
              )}
              {couponStatus === "invalid" && (
                <p className="text-xs font-semibold text-red-500">Invalid or expired coupon code</p>
              )}
            </div>

            <div className="flex justify-between items-center">
              <span className="font-bold text-gray-500">Grand Total</span>
              <span className="font-heading font-extrabold text-2xl text-accent">
                {discountAmount > 0 ? (
                  <>
                    <span className="text-sm font-bold text-gray-400 line-through mr-2 align-middle">
                      ৳{(subtotal + DELIVERY_FEE).toLocaleString()}
                    </span>
                    <span className="align-middle">৳{grandTotal.toLocaleString()}</span>
                  </>
                ) : (
                  `৳${grandTotal.toLocaleString()}`
                )}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
