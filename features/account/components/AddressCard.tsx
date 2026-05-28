"use client"

import { motion } from "framer-motion"
import { MapPin, Pencil } from "lucide-react"

interface Address {
  label: string
  name: string
  line1: string
  line2?: string
  city: string
  phone: string
}

export default function AddressCard({
  address,
  type,
}: {
  address: Address
  type: "shipping" | "billing"
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-200 group"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-accent/10 flex items-center justify-center text-accent flex-shrink-0">
            <MapPin className="w-4 h-4" strokeWidth={2} />
          </div>
          <div>
            <p className="text-xs font-bold text-accent uppercase tracking-wider">
              {type === "shipping" ? "Default Shipping" : "Default Billing"}
            </p>
            <p className="text-[11px] text-gray-400 font-medium">{address.label}</p>
          </div>
        </div>
        <button className="opacity-0 group-hover:opacity-100 transition-opacity p-1.5 text-gray-400 hover:text-accent hover:bg-accent/5 rounded-lg cursor-pointer">
          <Pencil className="w-3.5 h-3.5" strokeWidth={2} />
        </button>
      </div>

      <div className="space-y-0.5 text-sm ml-11">
        <p className="font-semibold text-primary">{address.name}</p>
        <p className="text-gray-500 leading-snug">
          {address.line1}
          {address.line2 && <>, {address.line2}</>}
        </p>
        <p className="text-gray-500">{address.city}</p>
        <p className="text-gray-400 text-xs mt-1.5">{address.phone}</p>
      </div>
    </motion.div>
  )
}
