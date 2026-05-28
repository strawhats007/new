"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { useNotificationStore } from "@/stores/notificationStore"

export function NotificationBell() {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const notifications = useNotificationStore((s) => s.notifications)
  const unreadCount = useNotificationStore((s) => s.unreadCount())
  const markAsRead = useNotificationStore((s) => s.markAsRead)
  const markAllAsRead = useNotificationStore((s) => s.markAllAsRead)
  const fetchNotifications = useNotificationStore((s) => s.fetchNotifications)

  useEffect(() => {
    fetchNotifications()
    const interval = setInterval(fetchNotifications, 30000)
    return () => clearInterval(interval)
  }, [fetchNotifications])

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClick)
    return () => document.removeEventListener("mousedown", handleClick)
  }, [])

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="relative p-2 text-text-muted hover:text-accent transition-colors cursor-pointer"
        aria-label="Notifications"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
        </svg>
        {unreadCount > 0 && (
          <span className="absolute -top-0.5 -right-0.5 bg-accent text-white text-[10px] font-bold min-w-[18px] h-[18px] rounded-full flex items-center justify-center px-1 shadow-md">
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 top-full pt-2 w-80 z-50">
          <div className="bg-white border border-gray-100 rounded-xl shadow-xl overflow-hidden">
            <div className="p-4 border-b border-gray-100 flex items-center justify-between">
              <h3 className="font-heading font-bold text-sm text-primary">Notifications</h3>
              {unreadCount > 0 && (
                <button
                  onClick={markAllAsRead}
                  className="text-xs text-accent font-semibold hover:underline cursor-pointer"
                >
                  Mark all read
                </button>
              )}
            </div>

            <div className="max-h-[300px] overflow-y-auto">
              {notifications.length === 0 ? (
                <div className="p-8 text-center text-sm text-text-muted">
                  <p>No new notifications</p>
                </div>
              ) : (
                <div className="divide-y divide-gray-50">
                  {notifications.map((n) => (
                    <Link
                      key={n.id}
                      href="/admin/orders"
                      onClick={() => { markAsRead(n.id); setOpen(false) }}
                      className={`flex items-start gap-3 p-4 hover:bg-gray-50 transition-colors ${
                        !n.read ? "bg-accent/5" : ""
                      }`}
                    >
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                          !n.read ? "bg-accent/20 text-accent" : "bg-gray-100 text-gray-400"
                        }`}
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                        </svg>
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium text-primary truncate">
                          New order from {n.customerName}
                        </p>
                        <p className="text-xs text-text-muted mt-0.5">
                          ৳{n.total.toLocaleString()} • {n.orderId}
                        </p>
                        <p className="text-[10px] text-gray-400 mt-0.5">
                          {new Date(n.time).toLocaleDateString()}{" "}
                          {new Date(n.time).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                        </p>
                      </div>
                      {!n.read && (
                        <div className="w-2 h-2 bg-accent rounded-full shrink-0 mt-2" />
                      )}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/admin/orders"
              onClick={() => setOpen(false)}
              className="block text-center text-sm text-accent font-semibold py-3 border-t border-gray-100 hover:bg-gray-50 transition-colors"
            >
              View All Orders
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}
