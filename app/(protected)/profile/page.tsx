"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Star, Wallet, Settings } from "lucide-react"
import { useAuth } from "@/features/auth"
import { createClient } from "@/services/supabase/client"
import AccountLayout from "@/features/account/components/AccountLayout"
import UserOverviewCard from "@/features/account/components/UserOverviewCard"
import AddressCard from "@/features/account/components/AddressCard"
import RecentOrders from "@/features/account/components/RecentOrders"
import Link from "next/link"

const tabs = ["dashboard", "reviews", "wallet", "settings"] as const
type Tab = (typeof tabs)[number]

const shippingAddress = {
  label: "Home",
  name: "Tanvir Rahman",
  line1: "House 24, Road 12, Block K",
  line2: "Banani",
  city: "Dhaka, Bangladesh",
  phone: "+880 1712-345678",
}

const billingAddress = {
  label: "Same as shipping",
  name: "Tanvir Rahman",
  line1: "House 24, Road 12, Block K",
  line2: "Banani",
  city: "Dhaka, Bangladesh",
  phone: "+880 1712-345678",
}

interface ProfileOrder {
  id: string
  order_id: string
  created_at: string | null
  total: number
  status: string
  items?: Array<{ product_name: string; quantity: number }>
}

export default function ProfilePage() {
  const { user, loading: authLoading } = useAuth()
  const [profile, setProfile] = useState<{
    full_name: string | null
    phone: string | null
  } | null>(null)
  const [profileLoading, setProfileLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<Tab>("dashboard")
  const [orders, setOrders] = useState<ProfileOrder[]>([])
  const [ordersLoading, setOrdersLoading] = useState(true)

  useEffect(() => {
    if (!user) return
    const supabase = createClient()
    ;(async () => {
      try {
        const [{ data: profileData }, { data: ordersData }] = await Promise.all([
          supabase.from("profiles").select("full_name, phone").eq("id", user.id).maybeSingle(),
          supabase.from("orders").select("*").eq("user_id", user.id).order("created_at", { ascending: false }),
        ])
        setProfile(profileData)
        setOrders(ordersData ?? [])
      } catch {
        // silent
      } finally {
        setProfileLoading(false)
        setOrdersLoading(false)
      }
    })()
  }, [user])

  if (authLoading || profileLoading) {
    return (
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 py-16 text-center">
        <div className="w-8 h-8 mx-auto rounded-full border-2 border-accent border-t-transparent animate-spin" />
      </div>
    )
  }

  return (
    <AccountLayout activeTab={activeTab} onTabChange={(slug: string) => { if (tabs.includes(slug as Tab)) setActiveTab(slug as Tab) }}>
      <AnimatePresence mode="wait">
        {activeTab === "dashboard" && (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -8 }}
            transition={{ duration: 0.2 }}
            className="space-y-6"
          >
            <UserOverviewCard user={user || {}} profile={profile} />

            <div>
              <h3 className="font-heading font-bold text-lg text-primary mb-4">
                Address Management
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <AddressCard address={shippingAddress} type="shipping" />
                <AddressCard address={billingAddress} type="billing" />
              </div>
            </div>

            <RecentOrders orders={orders} loading={ordersLoading} />
          </motion.div>
        )}

        {activeTab === "reviews" && (
          <motion.div
            key="reviews"
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -8 }}
            transition={{ duration: 0.2 }}
          >
            <div className="bg-white border border-gray-100 rounded-3xl p-8 md:p-10 text-center shadow-sm">
              <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-amber-50 flex items-center justify-center text-amber-400">
                <Star className="w-6 h-6" strokeWidth={2} />
              </div>
              <h3 className="font-heading font-bold text-lg text-primary mb-1">
                Your Reviews
              </h3>
              <p className="text-sm text-gray-400 mb-6 max-w-sm mx-auto">
                Reviews you&apos;ve written for purchased products will appear here.
              </p>
              <Link
                href="/orders"
                className="inline-flex text-xs font-bold text-white bg-accent hover:bg-accent-dark px-6 py-3 rounded-xl transition-all shadow-sm"
              >
                Review a Product
              </Link>
            </div>
          </motion.div>
        )}

        {activeTab === "wallet" && (
          <motion.div
            key="wallet"
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -8 }}
            transition={{ duration: 0.2 }}
          >
            <div className="bg-white border border-gray-100 rounded-3xl p-8 md:p-10 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-9 h-9 rounded-xl bg-accent/10 flex items-center justify-center text-accent">
                  <Wallet className="w-4 h-4" strokeWidth={2} />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-lg text-primary">Wallet</h3>
                  <p className="text-xs text-gray-400 font-medium">
                    Your balance and transaction history
                  </p>
                </div>
              </div>

              <div className="bg-gradient-to-br from-accent to-accent-dark rounded-2xl p-6 text-white mb-6 shadow-lg shadow-accent/20">
                <p className="text-xs text-white/70 font-medium mb-1">Available Balance</p>
                <p className="font-heading font-bold text-3xl">৳0.00</p>
              </div>

              <div className="text-center py-8">
                <p className="text-sm text-gray-400 font-medium">
                  No transaction history yet.
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === "settings" && (
          <motion.div
            key="settings"
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -8 }}
            transition={{ duration: 0.2 }}
          >
            <div className="bg-white border border-gray-100 rounded-3xl p-6 md:p-8 shadow-sm space-y-8">
              <div className="flex items-center gap-3 pb-5 border-b border-gray-100">
                <div className="w-9 h-9 rounded-xl bg-gray-50 flex items-center justify-center text-gray-400">
                  <Settings className="w-4 h-4" strokeWidth={2} />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-lg text-primary">Settings</h3>
                  <p className="text-xs text-gray-400 font-medium">
                    Manage your account preferences
                  </p>
                </div>
              </div>

              <section className="space-y-5">
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                  Profile Information
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-gray-400">Full Name</label>
                    <input
                      type="text"
                      defaultValue={profile?.full_name || ""}
                      placeholder="Your name"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl text-sm font-medium text-primary outline-none focus:border-accent focus:bg-white transition-all"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-gray-400">Phone</label>
                    <input
                      type="text"
                      defaultValue={profile?.phone || ""}
                      placeholder="+880 1XXX-XXXXXX"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl text-sm font-medium text-primary outline-none focus:border-accent focus:bg-white transition-all"
                    />
                  </div>
                  <div className="space-y-1.5 sm:col-span-2">
                    <label className="text-xs font-medium text-gray-400">Email</label>
                    <input
                      type="email"
                      defaultValue={user?.email || ""}
                      disabled
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl text-sm font-medium text-gray-400 outline-none cursor-not-allowed"
                    />
                  </div>
                </div>
                <div className="flex justify-end pt-2">
                  <button className="text-xs font-bold text-white bg-accent hover:bg-accent-dark px-6 py-3 rounded-xl transition-all shadow-sm cursor-pointer">
                    Save Changes
                  </button>
                </div>
              </section>

              <section className="space-y-5 pt-6 border-t border-gray-100">
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                  Change Password
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-lg">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-gray-400">New Password</label>
                    <input
                      type="password"
                      placeholder="••••••••"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl text-sm font-medium text-primary outline-none focus:border-accent focus:bg-white transition-all"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-gray-400">Confirm Password</label>
                    <input
                      type="password"
                      placeholder="••••••••"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl text-sm font-medium text-primary outline-none focus:border-accent focus:bg-white transition-all"
                    />
                  </div>
                </div>
                <div className="flex justify-end pt-2">
                  <button className="text-xs font-bold text-white bg-accent hover:bg-accent-dark px-6 py-3 rounded-xl transition-all shadow-sm cursor-pointer">
                    Update Password
                  </button>
                </div>
              </section>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </AccountLayout>
  )
}
