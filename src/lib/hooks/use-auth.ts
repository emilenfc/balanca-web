"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"
import { authApi } from "@/lib/api/auth"
import { usersApi } from "@/lib/api/users"
import type {
  AuthState,
  AuthContextType,
  LoginRequest,
  RegisterRequest,
} from "@/types/auth"
import { UserResponse } from "@/types/user"

interface AuthStore extends AuthState {
  login: (credentials: LoginRequest) => Promise<void>
  register: (data: RegisterRequest) => Promise<void>
  logout: () => Promise<void>
  refresh: () => Promise<void>  // Renamed from refreshToken to refresh
  updateUser: (user: Partial<UserResponse>) => void
  setLoading: (loading: boolean) => void
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      user: null,
      accessToken: null,
      refreshToken: null,  // This is the token string
      isAuthenticated: false,
      isLoading: false,

      setLoading: (loading) => set({ isLoading: loading }),

      login: async (credentials) => {
        set({ isLoading: true })
        try {
          const response = await authApi.login(credentials)
          set({
            user: response.user,
            accessToken: response.access_token,
            refreshToken: response.refresh_token,
            isAuthenticated: true,
            isLoading: false,
          })
          // Store tokens in localStorage
          localStorage.setItem("accessToken", response.access_token)
          localStorage.setItem("refreshToken", response.refresh_token)
        } catch (error) {
          set({ isLoading: false })
          throw error
        }
      },

      register: async (data) => {
        set({ isLoading: true })
        try {
          const response = await authApi.register(data)
          set({
            user: response.user,
            accessToken: response.access_token,
            refreshToken: response.refresh_token,
            isAuthenticated: true,
            isLoading: false,
          })
          localStorage.setItem("accessToken", response.access_token)
          localStorage.setItem("refreshToken", response.refresh_token)
        } catch (error) {
          set({ isLoading: false })
          throw error
        }
      },

      logout: async () => {
        try {
          await authApi.logout()
        } catch (error) {
          console.error("Logout error:", error)
        } finally {
          set({
            user: null,
            accessToken: null,
            refreshToken: null,
            isAuthenticated: false,
            isLoading: false,
          })
          localStorage.removeItem("accessToken")
          localStorage.removeItem("refreshToken")
        }
      },

      refresh: async () => {  // Renamed from refreshToken to refresh
        const state = get()
        const token = state.refreshToken  // Access the token string
        if (!token) return

        try {
          const response = await authApi.refreshToken({
            refresh_token: token,
          })
          set({
            accessToken: response.access_token,
            refreshToken: response.refresh_token,
          })
          localStorage.setItem("accessToken", response.access_token)
          localStorage.setItem("refreshToken", response.refresh_token)
        } catch (error) {
          get().logout()
        }
      },

      updateUser: (userData) => {
        set((state) => ({
          user: state.user ? { ...state.user, ...userData } : null,
        }))
      },
    }),
    {
      name: "auth-storage",
      partialize: (state) => ({
        user: state.user,
        accessToken: state.accessToken,
        refreshToken: state.refreshToken,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
)

export const useAuth = () => {
  const store = useAuthStore()
  
  return {
    ...store,
    // Add convenience methods
    isLoggedIn: store.isAuthenticated,
    fullName: store.user
      ? `${store.user.first_name} ${store.user.last_name}`
      : "",
  }
}