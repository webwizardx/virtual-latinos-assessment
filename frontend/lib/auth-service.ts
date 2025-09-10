import type { User, LoginResponse } from "./types"

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL

export interface LoginRequest {
  email: string
  password: string
}

export interface AuthResponse {
  message: string
  access_token: string
  user: {
    id: number
    name: string
    email: string
    email_verified_at: string | null
    created_at: string
    updated_at: string
    is_admin: boolean
  }
}

class AuthService {
  private token: string | null = null

  constructor() {
    if (typeof window !== "undefined") {
      this.token = localStorage.getItem("auth_token")
    }
  }

  async login(credentials: LoginRequest): Promise<AuthResponse> {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
      },
      body: JSON.stringify(credentials),
    })

    if (!response.ok) {
      const errorData = await response.json()
      throw new Error(errorData.message || "Login failed")
    }

    const data: AuthResponse = await response.json()

    // Store token in localStorage and set cookie
    if (typeof window !== "undefined") {
      localStorage.setItem("auth_token", data.access_token)
      localStorage.setItem("user", JSON.stringify(data.user))

      // Set cookie for server-side middleware
      document.cookie = `auth_token=${data.access_token}; path=/; max-age=${60 * 60 * 24 * 7}; secure; samesite=strict`
    }

    this.token = data.access_token
    return data
  }

  async logout(): Promise<void> {
    if (this.token) {
      try {
        await fetch(`${API_BASE_URL}/auth/logout`, {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${this.token}`,
            "Accept": "application/json",
          },
        })
      } catch (error) {
        console.error("Logout error:", error)
      }
    }

    // Clear local storage and cookies
    if (typeof window !== "undefined") {
      localStorage.removeItem("auth_token")
      localStorage.removeItem("user")

      // Clear cookie
      document.cookie = "auth_token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT"
    }

    this.token = null
  }

  async getCurrentUser(): Promise<User | null> {
    if (!this.token) {
      return null
    }

    try {
      const response = await fetch(`${API_BASE_URL}/auth/me`, {
        headers: {
          "Authorization": `Bearer ${this.token}`,
          "Accept": "application/json",
        },
      })

      if (!response.ok) {
        throw new Error("Failed to fetch user")
      }

      const data = await response.json()
      return data?.data
    } catch (error) {
      console.error("Get current user error:", error)
      return null
    }
  }

  getToken(): string | null {
    return this.token
  }

  isAuthenticated(): boolean {
    return !!this.token
  }

  // Get user from localStorage (for initial load)
  getUserFromStorage(): User | null {
    if (typeof window === "undefined") return null

    const userStr = localStorage.getItem("user")
    if (!userStr) return null

    try {
      return JSON.parse(userStr)
    } catch {
      return null
    }
  }
}

export const authService = new AuthService()
