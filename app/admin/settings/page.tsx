"use client"

import React, { useState } from "react"

type SettingsTab = "profile" | "store-info" | "delivery" | "security"

export default function AdminSettingsPage() {
  const [activeTab, setActiveTab] = useState<SettingsTab>("profile")

  const tabs: { id: SettingsTab; label: string; icon: React.ReactNode }[] = [
    {
      id: "profile",
      label: "Profile",
      icon: (
        <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      ),
    },
    {
      id: "store-info",
      label: "Store Info",
      icon: (
        <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      ),
    },
    {
      id: "delivery",
      label: "Delivery",
      icon: (
        <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10M21 16V10a1 1 0 00-1-1h-6v8m0 0h2" />
        </svg>
      ),
    },
    {
      id: "security",
      label: "Security",
      icon: (
        <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      ),
    },
  ]

  return (
    <div className="p-6 md:p-10 space-y-8">
      <div className="flex flex-col gap-2">
        <h2 className="text-3xl font-extrabold text-primary tracking-tight">System Settings</h2>
        <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Configure your profile, store details, shipping, and security</p>
      </div>

      <div className="bg-white border border-gray-100 rounded-3xl p-4 md:p-6 shadow-sm flex flex-col md:flex-row gap-8 min-h-[500px]">
        {/* Left: Tabs */}
        <div className="w-full md:w-[220px] flex-shrink-0 border-b md:border-b-0 md:border-r border-gray-100 pb-4 md:pb-0 md:pr-6 space-y-1 flex flex-row md:flex-col overflow-x-auto md:overflow-x-visible">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`flex items-center gap-3 px-4 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all cursor-pointer w-full text-left border-l-4 ${
                activeTab === t.id
                  ? "border-accent text-accent bg-orange-50/50"
                  : "border-transparent text-gray-400 hover:text-primary hover:bg-gray-50"
              }`}
            >
              {t.icon}
              <span>{t.label}</span>
            </button>
          ))}
        </div>

        {/* Right: Content */}
        <div className="flex-grow">
          {/* Profile */}
          {activeTab === "profile" && (
            <div className="space-y-6 animate-fadeIn bg-white border border-gray-100 rounded-3xl p-6 shadow-xs">
              <div className="pb-4 border-b border-gray-50">
                <h3 className="text-xl font-extrabold text-primary">Admin Profile</h3>
                <p className="text-xs text-gray-400 font-semibold mt-1">Manage your administrative personal profile details and avatar</p>
              </div>
              <div className="flex flex-col sm:flex-row items-center gap-6 pb-2">
                <div className="relative group">
                  <div className="w-24 h-24 rounded-full bg-orange-100 border-2 border-accent/20 flex items-center justify-center text-accent text-3xl font-extrabold shadow-sm overflow-hidden select-none">
                    <span>A</span>
                  </div>
                </div>
                <div className="space-y-1 text-center sm:text-left">
                  <h4 className="text-base font-bold text-primary">Administrator</h4>
                  <p className="text-xs text-gray-400 font-semibold">Portal Super Admin</p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Admin Name</label>
                  <input type="text" defaultValue="Administrator" className="w-full px-4 py-3 bg-[#f8f9fa] border border-[#f1f3f5] rounded-xl text-sm font-semibold text-primary focus:outline-none focus:border-accent focus:bg-white transition-all" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Email Address</label>
                  <input type="email" defaultValue="admin@otakuvault.com" className="w-full px-4 py-3 bg-[#f8f9fa] border border-[#f1f3f5] rounded-xl text-sm font-semibold text-primary focus:outline-none focus:border-accent focus:bg-white transition-all" />
                </div>
                <div className="space-y-1.5 md:col-span-2">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Phone Number</label>
                  <input type="text" defaultValue="+880 1712-345678" className="w-full px-4 py-3 bg-[#f8f9fa] border border-[#f1f3f5] rounded-xl text-sm font-semibold text-primary focus:outline-none focus:border-accent focus:bg-white transition-all" />
                </div>
              </div>
              <div className="pt-4 border-t border-gray-50 flex justify-end">
                <button className="bg-accent hover:bg-accent-dark text-white px-6 py-3.5 rounded-xl font-bold text-sm shadow-sm transition-all duration-300 flex items-center gap-2 cursor-pointer hover:shadow">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                  </svg>
                  Save Changes
                </button>
              </div>
            </div>
          )}

          {/* Store Info */}
          {activeTab === "store-info" && (
            <div className="space-y-6 animate-fadeIn bg-white border border-gray-100 rounded-3xl p-6 shadow-xs">
              <div className="pb-4 border-b border-gray-50">
                <h3 className="text-xl font-extrabold text-primary">Store Information</h3>
                <p className="text-xs text-gray-400 font-semibold mt-1">General metadata and contact information for your online shop</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Store Name</label>
                  <input type="text" defaultValue="Otaku VaultBD" className="w-full px-4 py-3 bg-[#f8f9fa] border border-[#f1f3f5] rounded-xl text-sm font-semibold text-primary focus:outline-none focus:border-accent focus:bg-white transition-all" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Store Email</label>
                  <input type="email" defaultValue="support@otakuvault.com" className="w-full px-4 py-3 bg-[#f8f9fa] border border-[#f1f3f5] rounded-xl text-sm font-semibold text-primary focus:outline-none focus:border-accent focus:bg-white transition-all" />
                </div>
                <div className="space-y-1.5 md:col-span-2">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Store Address</label>
                  <textarea defaultValue="Banani, Dhaka, Bangladesh" rows={4} className="w-full px-4 py-3 bg-[#f8f9fa] border border-[#f1f3f5] rounded-xl text-sm font-semibold text-primary focus:outline-none focus:border-accent focus:bg-white transition-all resize-none" />
                </div>
              </div>
              <div className="pt-4 border-t border-gray-50 flex justify-end">
                <button className="bg-accent hover:bg-accent-dark text-white px-6 py-3.5 rounded-xl font-bold text-sm shadow-sm transition-all duration-300 flex items-center gap-2 cursor-pointer hover:shadow">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                  </svg>
                  Save Changes
                </button>
              </div>
            </div>
          )}

          {/* Delivery */}
          {activeTab === "delivery" && (
            <div className="space-y-6 animate-fadeIn bg-white border border-gray-100 rounded-3xl p-6 shadow-xs">
              <div className="pb-4 border-b border-gray-50">
                <h3 className="text-xl font-extrabold text-primary">Delivery Settings</h3>
                <p className="text-xs text-gray-400 font-semibold mt-1">Configure shipping costs and free delivery thresholds</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Dhaka Delivery Fee (BDT)</label>
                  <input type="number" defaultValue={60} className="w-full px-4 py-3 bg-[#f8f9fa] border border-[#f1f3f5] rounded-xl text-sm font-semibold text-primary focus:outline-none focus:border-accent focus:bg-white transition-all" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Outside Dhaka Fee (BDT)</label>
                  <input type="number" defaultValue={120} className="w-full px-4 py-3 bg-[#f8f9fa] border border-[#f1f3f5] rounded-xl text-sm font-semibold text-primary focus:outline-none focus:border-accent focus:bg-white transition-all" />
                </div>
                <div className="space-y-1.5 md:col-span-2">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Free Delivery Minimum Order (BDT)</label>
                  <input type="number" defaultValue={3000} className="w-full px-4 py-3 bg-[#f8f9fa] border border-[#f1f3f5] rounded-xl text-sm font-semibold text-primary focus:outline-none focus:border-accent focus:bg-white transition-all" />
                </div>
              </div>
              <div className="pt-4 border-t border-gray-50 flex justify-end">
                <button className="bg-accent hover:bg-accent-dark text-white px-6 py-3.5 rounded-xl font-bold text-sm shadow-sm transition-all duration-300 flex items-center gap-2 cursor-pointer hover:shadow">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                  </svg>
                  Save Changes
                </button>
              </div>
            </div>
          )}

          {/* Security */}
          {activeTab === "security" && (
            <div className="space-y-6 animate-fadeIn bg-white border border-gray-100 rounded-3xl p-6 shadow-xs">
              <div className="pb-4 border-b border-gray-50">
                <h3 className="text-xl font-extrabold text-primary">Security Settings</h3>
                <p className="text-xs text-gray-400 font-semibold mt-1">Manage portal password and authentication credentials</p>
              </div>
              <div className="space-y-4 max-w-lg">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Current Password</label>
                  <input type="password" placeholder="••••••••" className="w-full px-4 py-3 bg-[#f8f9fa] border border-[#f1f3f5] rounded-xl text-sm font-semibold text-primary focus:outline-none focus:border-accent focus:bg-white transition-all" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">New Password</label>
                  <input type="password" placeholder="••••••••" className="w-full px-4 py-3 bg-[#f8f9fa] border border-[#f1f3f5] rounded-xl text-sm font-semibold text-primary focus:outline-none focus:border-accent focus:bg-white transition-all" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Confirm New Password</label>
                  <input type="password" placeholder="••••••••" className="w-full px-4 py-3 bg-[#f8f9fa] border border-[#f1f3f5] rounded-xl text-sm font-semibold text-primary focus:outline-none focus:border-accent focus:bg-white transition-all" />
                </div>
              </div>
              <div className="pt-4 border-t border-gray-50 flex justify-end">
                <button className="bg-accent hover:bg-accent-dark text-white px-6 py-3.5 rounded-xl font-bold text-sm shadow-sm transition-all duration-300 flex items-center gap-2 cursor-pointer hover:shadow">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                  Update Password
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
