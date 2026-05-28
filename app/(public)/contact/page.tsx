"use client"

import { useState } from "react"

export default function ContactPage() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle")

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus("sending")

    try {
      const res = await fetch("/api/v1/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      })

      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.error ?? "Failed to send")
      }

      setStatus("sent")
      setName("")
      setEmail("")
      setMessage("")
    } catch {
      setStatus("error")
    }
  }

  return (
    <div className="mx-auto max-w-[800px] px-6 md:px-16 py-16">
      <h1 className="font-heading text-2xl md:text-3xl font-bold mb-2">Contact Us</h1>
      <p className="text-text-muted mb-10">Have questions? We&apos;d love to hear from you.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        {[
          { label: "Email", value: "support@otakuvaultbd.com" },
          { label: "Phone", value: "+880 1XXX-XXXXXX" },
          { label: "Location", value: "Dhaka, Bangladesh" },
          { label: "Hours", value: "Sun–Thu, 10 AM – 7 PM" },
        ].map((c) => (
          <div key={c.label} className="bg-card rounded-xl p-5 shadow-sm border border-gray-100">
            <p className="text-xs text-text-muted mb-1">{c.label}</p>
            <p className="font-semibold">{c.value}</p>
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="space-y-5 bg-card rounded-xl p-6 shadow-sm">
        <h2 className="font-heading text-lg font-bold">Send a Message</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent/30"
          />
          <input
            type="email"
            placeholder="Your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent/30"
          />
        </div>
        <textarea
          rows={5}
          placeholder="Your Message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
          className="w-full border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent/30 resize-none"
        />
                <button
                  type="submit"
                  className="md:col-span-2 bg-accent hover:bg-accent-dark text-white font-semibold px-8 py-3.5 rounded-xl transition-all cursor-pointer"
                >
                  Send Message
                </button>
      </form>
    </div>
  )
}
