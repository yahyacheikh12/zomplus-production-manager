import { create } from 'zustand'

export const useNotificationStore = create((set, get) => ({
  notifications: [],
  unreadCount: 0,

  setNotifications: (notifications) => {
    const unreadCount = notifications.filter(n => !n.read).length
    set({ notifications, unreadCount })
  },

  addNotification: (notification) => set((state) => {
    const newNotifications = [notification, ...state.notifications]
    const unreadCount = newNotifications.filter(n => !n.read).length
    return { 
      notifications: newNotifications,
      unreadCount
    }
  }),

  removeNotification: (id) => set((state) => {
    const newNotifications = state.notifications.filter(n => n.id !== id)
    const unreadCount = newNotifications.filter(n => !n.read).length
    return {
      notifications: newNotifications,
      unreadCount
    }
  }),

  markAsRead: (id) => set((state) => {
    const newNotifications = state.notifications.map(n =>
      n.id === id ? { ...n, read: true } : n
    )
    const unreadCount = newNotifications.filter(n => !n.read).length
    return {
      notifications: newNotifications,
      unreadCount
    }
  }),

  markAllAsRead: () => set((state) => ({
    notifications: state.notifications.map(n => ({ ...n, read: true })),
    unreadCount: 0
  })),

  clearNotifications: () => set({ notifications: [], unreadCount: 0 })
}))
