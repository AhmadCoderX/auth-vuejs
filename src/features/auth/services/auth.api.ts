import axios from 'axios'
import type { LoginInput } from '../schemas/login.schema'
import type { SignupInput } from '../schemas/signup.schema'

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8000'

const api = axios.create({
  baseURL: `${API_BASE}/api/v1`,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor to add auth token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Response interceptor for token refresh
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true

      try {
        const refreshToken = localStorage.getItem('refreshToken')
        if (refreshToken) {
          const response = await axios.post(`${API_BASE}/api/v1/auth/refresh`, {
            refresh: refreshToken
          })
          
          const { access } = response.data
          localStorage.setItem('accessToken', access)
          
          // Retry the original request
          originalRequest.headers.Authorization = `Bearer ${access}`
          return api(originalRequest)
        }
      } catch (refreshError) {
        // Refresh failed, redirect to login
        localStorage.removeItem('accessToken')
        localStorage.removeItem('refreshToken')
        window.location.href = '/login'
        return Promise.reject(refreshError)
      }
    }

    return Promise.reject(error)
  }
)

export const authApi = {
  async login(credentials: LoginInput) {
    const response = await api.post('/auth/login', credentials)
    return response.data
  },

  async register(userData: SignupInput) {
    const response = await api.post('/auth/register', userData)
    return response.data
  },

  async refresh(refreshToken: string) {
    const response = await api.post('/auth/refresh', { refresh: refreshToken })
    return response.data
  },

  async logout() {
    await api.post('/auth/logout')
  },

  async forgotPassword(email: string) {
    await api.post('/auth/forgot-password', { email })
  },

  async resetPassword(token: string, password: string) {
    await api.post('/auth/reset-password', { token, password })
  }
}
