import { describe, it, expect, vi, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useAuthStore } from '../auth.store'
import * as authApi from '../../services/auth.api'

// Mock the auth API
vi.mock('../../services/auth.api', () => ({
  authApi: {
    login: vi.fn(),
    register: vi.fn(),
    logout: vi.fn(),
    refresh: vi.fn(),
    forgotPassword: vi.fn(),
    resetPassword: vi.fn()
  }
}))

describe('Auth Store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    vi.clearAllMocks()
    localStorage.clear()
  })

  it('should initialize with no user', () => {
    const store = useAuthStore()
    expect(store.user).toBeNull()
    expect(store.isAuthenticated).toBe(false)
  })

  it('should login successfully', async () => {
    const mockUser = {
      id: '1',
      role: 'customer' as const,
      email: 'test@example.com',
      firstName: 'Test',
      lastName: 'User',
      emailVerified: true
    }
    const mockTokens = {
      access: 'access-token',
      refresh: 'refresh-token'
    }

    vi.mocked(authApi.authApi.login).mockResolvedValue({
      user: mockUser,
      tokens: mockTokens
    })

    const store = useAuthStore()
    const result = await store.login({
      email: 'test@example.com',
      password: 'password123',
      remember: false
    })

    expect(result).toBe(true)
    expect(store.user).toEqual(mockUser)
    expect(store.isAuthenticated).toBe(true)
    expect(localStorage.getItem('accessToken')).toBe('access-token')
    expect(localStorage.getItem('refreshToken')).toBe('refresh-token')
  })

  it('should handle login failure', async () => {
    vi.mocked(authApi.authApi.login).mockRejectedValue({
      response: { data: { message: 'Invalid credentials' } }
    })

    const store = useAuthStore()
    const result = await store.login({
      email: 'test@example.com',
      password: 'wrong-password',
      remember: false
    })

    expect(result).toBe(false)
    expect(store.user).toBeNull()
    expect(store.error).toBe('Invalid credentials')
  })

  it('should register successfully', async () => {
    const mockUser = {
      id: '1',
      role: 'customer' as const,
      email: 'new@example.com',
      firstName: 'New',
      lastName: 'User',
      emailVerified: false
    }
    const mockTokens = {
      access: 'access-token',
      refresh: 'refresh-token'
    }

    vi.mocked(authApi.authApi.register).mockResolvedValue({
      user: mockUser,
      tokens: mockTokens,
      requiresEmailVerification: true
    })

    const store = useAuthStore()
    const result = await store.register({
      role: 'customer',
      firstName: 'New',
      lastName: 'User',
      email: 'new@example.com',
      password: 'password123',
      confirmPassword: 'password123',
      acceptTos: true,
      marketingOptIn: false
    })

    expect(result).toBe(true)
    expect(store.user).toEqual(mockUser)
    expect(store.isAuthenticated).toBe(true)
  })

  it('should logout successfully', async () => {
    vi.mocked(authApi.authApi.logout).mockResolvedValue(undefined)

    const store = useAuthStore()
    // Set some initial state by calling login first
    const mockUser = {
      id: '1',
      role: 'customer' as const,
      email: 'test@example.com',
      firstName: 'Test',
      lastName: 'User',
      emailVerified: true
    }
    const mockTokens = {
      access: 'access-token',
      refresh: 'refresh-token'
    }

    vi.mocked(authApi.authApi.login).mockResolvedValue({
      user: mockUser,
      tokens: mockTokens
    })

    await store.login({
      email: 'test@example.com',
      password: 'password123',
      remember: false
    })

    expect(store.user).toEqual(mockUser)

    await store.logout()

    expect(store.user).toBeNull()
    expect(localStorage.getItem('accessToken')).toBeNull()
    expect(localStorage.getItem('refreshToken')).toBeNull()
  })

  it('should clear error', async () => {
    const store = useAuthStore()
    
    // Trigger an error first
    vi.mocked(authApi.authApi.login).mockRejectedValue({
      response: { data: { message: 'Some error' } }
    })

    await store.login({
      email: 'test@example.com',
      password: 'wrong-password',
      remember: false
    })

    expect(store.error).toBe('Some error')
    
    store.clearError()
    expect(store.error).toBeNull()
  })
})
