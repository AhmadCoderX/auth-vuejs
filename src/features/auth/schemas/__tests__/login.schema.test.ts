import { describe, it, expect } from 'vitest'
import { LoginSchema } from '../login.schema'

describe('Login Schema', () => {
  it('should validate correct login data', () => {
    const validData = {
      email: 'test@example.com',
      password: 'password123',
      remember: true
    }

    const result = LoginSchema.safeParse(validData)
    expect(result.success).toBe(true)
    if (result.success) {
      expect(result.data).toEqual(validData)
    }
  })

  it('should validate login data without remember field', () => {
    const validData = {
      email: 'test@example.com',
      password: 'password123'
    }

    const result = LoginSchema.safeParse(validData)
    expect(result.success).toBe(true)
    if (result.success) {
      expect(result.data.remember).toBe(false) // default value
    }
  })

  it('should reject invalid email', () => {
    const invalidData = {
      email: 'invalid-email',
      password: 'password123'
    }

    const result = LoginSchema.safeParse(invalidData)
    expect(result.success).toBe(false)
  })

  it('should reject empty password', () => {
    const invalidData = {
      email: 'test@example.com',
      password: ''
    }

    const result = LoginSchema.safeParse(invalidData)
    expect(result.success).toBe(false)
  })

  it('should reject missing required fields', () => {
    const invalidData = {
      email: 'test@example.com'
      // missing password
    }

    const result = LoginSchema.safeParse(invalidData)
    expect(result.success).toBe(false)
  })
})
