"use client"

import { useState, useEffect, useCallback } from "react"
import { useRouter } from "next/navigation"
import { authService, type LoginRequest } from "@/lib/auth-service"
import type { User } from "@/lib/types"
import { useToast } from "@/hooks/use-toast"

interface AuthState {
  user: User | null
  isLoading: boolean
  isAuthenticated: boolean
}

export function useAuth() {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    isLoading: true,
    isAuthenticated: false,
  })

  const router = useRouter()
  const { toast } = useToast()

  // Initialize auth state from localStorage
  useEffect(() => {
    const initializeAuth = () => {
      const user = authService.getUserFromStorage()
      const isAuthenticated = authService.isAuthenticated()

      setAuthState({
        user,
        isLoading: false,
        isAuthenticated,
      })
    }

    initializeAuth()
  }, [])

  const login = useCallback(async (credentials: LoginRequest) => {
    try {
      setAuthState(prev => ({ ...prev, isLoading: true }))

      const response = await authService.login(credentials)

      setAuthState({
        user: response.user,
        isLoading: false,
        isAuthenticated: true,
      })

      toast({
        title: "Login successful",
        description: "Welcome to the admin dashboard",
      })

      return response
    } catch (error) {
      setAuthState(prev => ({ ...prev, isLoading: false }))
      throw error
    }
  }, [toast])

  const logout = useCallback(async () => {
    try {
      await authService.logout()

      setAuthState({
        user: null,
        isLoading: false,
        isAuthenticated: false,
      })

      toast({
        title: "Logged out",
        description: "You have been successfully logged out",
      })

      router.push("/login")
    } catch (error) {
      console.error("Logout error:", error)
      // Still clear local state even if API call fails
      setAuthState({
        user: null,
        isLoading: false,
        isAuthenticated: false,
      })
      router.push("/login")
    }
  }, [router, toast])

  const refreshUser = useCallback(async () => {
    try {
      const user = await authService.getCurrentUser()
      setAuthState(prev => ({
        ...prev,
        user,
        isAuthenticated: !!user,
      }))
    } catch (error) {
      console.error("Refresh user error:", error)
      setAuthState(prev => ({
        ...prev,
        user: null,
        isAuthenticated: false,
      }))
    }
  }, [])

  return {
    ...authState,
    login,
    logout,
    refreshUser,
  }
}
