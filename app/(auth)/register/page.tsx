"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { useAuth } from "@/features/auth"

export default function RegisterPage() {
  const router = useRouter()
  const { signUp } = useAuth()
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" })
  const [error, setError] = useState("")
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (form.password !== form.confirm) {
      setError("Passwords do not match.")
      return
    }
    if (form.password.length < 6) {
      setError("Password must be at least 6 characters.")
      return
    }

    setLoading(true)
    const { error } = await signUp(form.email, form.password, form.name)
    if (error) {
      setError(error.message)
      setLoading(false)
    } else {
      setSuccess(true)
      setLoading(false)
    }
  }

  const update = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [field]: e.target.value }))

  if (success) {
    return (
      <div className="w-full max-w-md bg-card rounded-2xl shadow-lg p-8 mx-4 text-center">
        <div className="w-14 h-14 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-2xl mx-auto mb-4">&#10003;</div>
        <h1 className="font-heading text-xl font-bold mb-2">Check Your Email</h1>
        <p className="text-text-muted text-sm mb-6">We&apos;ve sent a confirmation link to <strong>{form.email}</strong></p>
        <Link href="/login" className="text-accent font-semibold hover:underline">Go to Sign In</Link>
      </div>
    )
  }

  return (
    <div className="w-full max-w-md bg-card rounded-2xl shadow-lg p-8 mx-4">
      <div className="text-center mb-8">
        <Link href="/" className="font-heading text-2xl font-bold text-accent">OtakuVaultBD</Link>
        <h1 className="font-heading text-xl font-bold mt-4">Create Account</h1>
        <p className="text-text-muted text-sm mt-1">Join the Otaku community</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {error && (
          <div className="bg-red-50 text-red-600 text-sm rounded-lg px-4 py-2.5 text-center">{error}</div>
        )}

        <div>
          <label className="block text-sm font-medium mb-1">Full Name</label>
          <input required value={form.name} onChange={update("name")}
            className="w-full border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent/30" />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <input type="email" required value={form.email} onChange={update("email")}
            className="w-full border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent/30"
            placeholder="your@email.com" />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Password</label>
          <input type="password" required value={form.password} onChange={update("password")}
            className="w-full border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent/30"
            placeholder="Min 6 characters" />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Confirm Password</label>
          <input type="password" required value={form.confirm} onChange={update("confirm")}
            className="w-full border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent/30" />
        </div>

        <button type="submit" disabled={loading}
          className="w-full bg-accent hover:bg-accent-dark disabled:bg-gray-300 disabled:cursor-not-allowed text-white py-3 rounded-xl font-semibold transition-all"
        >
          {loading ? "Creating account..." : "Create Account"}
        </button>
      </form>

      <p className="text-center text-sm text-text-muted mt-6">
        Already have an account?{" "}
        <Link href="/login" className="text-accent font-semibold hover:underline">Sign In</Link>
      </p>
    </div>
  )
}
