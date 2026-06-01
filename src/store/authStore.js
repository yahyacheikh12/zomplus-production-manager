import { create } from 'zustand'
import { authService } from '../lib/authService'

export const useAuthStore = create((set) => ({
  user: null,
  userProfile: null,
  loading: true,
  error: null,

  setUser: (user) => set({ user }),
  setUserProfile: (profile) => set({ userProfile: profile }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),

  signIn: async (email, password) => {
    set({ loading: true, error: null })
    try {
      const data = await authService.signIn(email, password)
      set({ user: data.user, loading: false })
      return data
    } catch (error) {
      set({ error: error.message, loading: false })
      throw error
    }
  },

  signUp: async (email, password, userData) => {
    set({ loading: true, error: null })
    try {
      const data = await authService.signUp(email, password, userData)
      set({ loading: false })
      return data
    } catch (error) {
      set({ error: error.message, loading: false })
      throw error
    }
  },

  signOut: async () => {
    set({ loading: true })
    try {
      await authService.signOut()
      set({ user: null, userProfile: null, loading: false })
    } catch (error) {
      set({ error: error.message, loading: false })
      throw error
    }
  },

  getCurrentUser: async () => {
    try {
      const user = await authService.getCurrentUser()
      set({ user })
      if (user) {
        const profile = await authService.getUserProfile(user.id)
        set({ userProfile: profile })
      }
      set({ loading: false })
      return user
    } catch (error) {
      set({ error: error.message, loading: false })
      throw error
    }
  }
}))
