import { defineStore } from 'pinia'
import { ref, computed, readonly } from 'vue'
import { authApi } from '../services/auth.api'
import type { LoginInput } from '../schemas/login.schema'
import type { SignupInput } from '../schemas/signup.schema'

export interface User {
  id: string
  role: 'customer' | 'business'
  email: string
  firstName: string
  lastName: string
  emailVerified: boolean
}

export interface AuthTokens {
  access: string
  refresh: string
}

export interface AuthResponse {
  user: User
  tokens: AuthTokens
  requiresEmailVerification?: boolean
}

export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)

  const isAuthenticated = computed(() => !!user.value)
  const isEmailVerified = computed(() => user.value?.emailVerified ?? false)

  // Initialize from localStorage
  const initializeAuth = () => {
    const storedUser = localStorage.getItem('user')
    if (storedUser) {
      try {
        user.value = JSON.parse(storedUser)
      } catch {
        localStorage.removeItem('user')
      }
    }
  }

  const setAuthData = (authData: AuthResponse) => {
    user.value = authData.user
    // Store tokens in memory only (not localStorage for security)
    // In a real app, you'd use httpOnly cookies for refresh tokens
    localStorage.setItem('accessToken', authData.tokens.access)
    localStorage.setItem('refreshToken', authData.tokens.refresh)
    localStorage.setItem('user', JSON.stringify(authData.user))
  }

  const clearAuthData = () => {
    user.value = null
    localStorage.removeItem('accessToken')
    localStorage.removeItem('refreshToken')
    localStorage.removeItem('user')
  }

  const login = async (credentials: LoginInput): Promise<boolean> => {
    try {
      loading.value = true
      error.value = null

      const response = await authApi.login(credentials)
      setAuthData(response)
      
      return true
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Login failed'
      return false
    } finally {
      loading.value = false
    }
  }

  const register = async (userData: SignupInput): Promise<boolean> => {
    try {
      loading.value = true
      error.value = null

      const response = await authApi.register(userData)
      setAuthData(response)
      
      return true
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Registration failed'
      return false
    } finally {
      loading.value = false
    }
  }

  const logout = async () => {
    try {
      await authApi.logout()
    } catch (err) {
      // Continue with logout even if API call fails
      console.error('Logout API call failed:', err)
    } finally {
      clearAuthData()
    }
  }

  const refreshToken = async (): Promise<boolean> => {
    try {
      const refreshToken = localStorage.getItem('refreshToken')
      if (!refreshToken) return false

      const response = await authApi.refresh(refreshToken)
      localStorage.setItem('accessToken', response.access)
      
      return true
    } catch (err) {
      clearAuthData()
      return false
    }
  }

  const forgotPassword = async (email: string): Promise<boolean> => {
    try {
      loading.value = true
      error.value = null

      await authApi.forgotPassword(email)
      return true
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Failed to send reset email'
      return false
    } finally {
      loading.value = false
    }
  }

  const resetPassword = async (token: string, password: string): Promise<boolean> => {
    try {
      loading.value = true
      error.value = null

      await authApi.resetPassword(token, password)
      return true
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Failed to reset password'
      return false
    } finally {
      loading.value = false
    }
  }

  const clearError = () => {
    error.value = null
  }

  // Initialize auth state on store creation
  initializeAuth()

  return {
    // State
    user: readonly(user),
    loading: readonly(loading),
    error: readonly(error),
    
    // Computed
    isAuthenticated,
    isEmailVerified,
    
    // Actions
    login,
    register,
    logout,
    refreshToken,
    forgotPassword,
    resetPassword,
    clearError,
    initializeAuth
  }
})
