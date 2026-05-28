"use client"

import { motion } from "framer-motion"
import { User, Mail, ShieldCheck, ChevronRight } from "lucide-react"

interface UserData {
  name: string
  email: string
  phone: string
  memberSince: string
}

export default function UserOverviewCard({
  user,
  profile,
}: {
  user: { email?: string | null }
  profile: { full_name?: string | null; phone?: string | null } | null
}) {
  const data: UserData = {
    name: profile?.full_name || user?.email?.split("@")[0] || "User",
    email: user?.email || "—",
    phone: profile?.phone || "—",
    memberSince: "2026",
  }

  const initials = data.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2)

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white border border-gray-100 rounded-3xl p-6 md:p-8 shadow-sm"
    >
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
        {/* Avatar */}
        <div className="relative flex-shrink-0">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent to-accent-dark flex items-center justify-center text-white font-heading font-bold text-xl shadow-lg shadow-accent/20">
            {initials}
          </div>
          <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-emerald-500 rounded-full flex items-center justify-center shadow-sm border-2 border-white">
            <ShieldCheck className="w-2.5 h-2.5 text-white" strokeWidth={3} />
          </div>
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            <h2 className="font-heading font-bold text-xl text-primary truncate">
              {data.name}
            </h2>
            <span className="flex-shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-accent/10 text-accent text-[10px] font-bold">
              <ShieldCheck className="w-2.5 h-2.5" strokeWidth={3} />
              Verified
            </span>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 text-sm text-gray-400">
            <span className="flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5" strokeWidth={2} />
              {data.email}
            </span>
            <span className="hidden sm:block text-gray-200">|</span>
            <span className="flex items-center gap-1.5">
              <User className="w-3.5 h-3.5" strokeWidth={2} />
              Member since {data.memberSince}
            </span>
          </div>
        </div>

        {/* Stats */}
        <div className="flex items-center gap-4 sm:gap-6 flex-shrink-0">
          {[
            { label: "Orders", value: "12" },
            { label: "Reviews", value: "8" },
            { label: "Wallet", value: "৳0" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-heading font-bold text-lg text-primary">{stat.value}</p>
              <p className="text-[11px] text-gray-400 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Progress + actions */}
      <div className="mt-6 pt-5 border-t border-gray-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4 w-full sm:w-auto">
          <div className="flex-1 sm:w-48">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs text-gray-400 font-medium">Profile</span>
              <span className="text-xs text-gray-500 font-semibold">75%</span>
            </div>
            <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "75%" }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="h-full bg-accent rounded-full"
              />
            </div>
          </div>
          <button className="text-xs text-accent font-bold hover:underline flex items-center gap-1 whitespace-nowrap cursor-pointer">
            Complete
            <ChevronRight className="w-3 h-3" strokeWidth={3} />
          </button>
        </div>
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <button className="text-xs font-semibold text-gray-500 hover:text-primary px-4 py-2 rounded-xl border border-gray-200 hover:border-gray-300 transition-all cursor-pointer">
            Edit Profile
          </button>
          <button className="text-xs font-semibold text-white bg-accent hover:bg-accent-dark px-4 py-2 rounded-xl transition-all shadow-sm cursor-pointer">
            View Activity
          </button>
        </div>
      </div>
    </motion.div>
  )
}
