import { create } from "zustand"

interface OrderNotification {
  id: string
  orderId: string
  customerName: string
  total: number
  time: string
  read: boolean
}

interface NotificationStore {
  notifications: OrderNotification[]
  unreadCount: () => number
  addNotification: (n: OrderNotification) => void
  markAsRead: (id: string) => void
  markAllAsRead: () => void
  fetchNotifications: () => Promise<void>
}

export const useNotificationStore = create<NotificationStore>((set, get) => ({
  notifications: [],

  unreadCount: () => get().notifications.filter((n) => !n.read).length,

  addNotification: (n) =>
    set((state) => ({
      notifications: [n, ...state.notifications],
    })),

  markAsRead: (id) =>
    set((state) => ({
      notifications: state.notifications.map((n) =>
        n.id === id ? { ...n, read: true } : n,
      ),
    })),

  markAllAsRead: () =>
    set((state) => ({
      notifications: state.notifications.map((n) => ({ ...n, read: true })),
    })),

  fetchNotifications: async () => {
    try {
      const res = await fetch("/api/v1/orders")
      if (!res.ok) return
      const data = await res.json()
      const orders = data.data ?? data.orders ?? data
      if (Array.isArray(orders)) {
        const existing = get().notifications
        const existingIds = new Set(existing.map((n) => n.id))

        const newNotifs = orders
          .filter((o: { status?: string }) => o.status === "Pending" || o.status === "Processing")
          .map((o: { id: string; order_id: string; customer_name: string; total: number; created_at: string }) => ({
            id: o.id,
            orderId: o.order_id,
            customerName: o.customer_name ?? "Customer",
            total: o.total,
            time: o.created_at,
            read: false,
          }))
          .filter((n: { id: string }) => !existingIds.has(n.id))

        if (newNotifs.length > 0) {
          set((state) => ({
            notifications: [...newNotifs, ...state.notifications],
          }))
        }
      }
    } catch {
      // silently fail
    }
  },
}))
