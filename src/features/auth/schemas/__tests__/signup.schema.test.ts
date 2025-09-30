import { describe, it, expect } from 'vitest'
import { SignupSchema } from '../signup.schema'

describe('Signup Schema', () => {
  it('should validate correct customer signup data', () => {
    const validData = {
      role: 'customer',
      firstName: 'John',
      lastName: 'Doe',
      email: 'john@example.com',
      password: 'password123',
      confirmPassword: 'password123',
      acceptTos: true,
      marketingOptIn: false
    }

    const result = SignupSchema.safeParse(validData)
    expect(result.success).toBe(true)
  })

  it('should validate correct business signup data', () => {
    const validData = {
      role: 'business',
      firstName: 'Jane',
      lastName: 'Smith',
      email: 'jane@example.com',
      password: 'password123',
      confirmPassword: 'password123',
      acceptTos: true,
      marketingOptIn: true,
      business: {
        businessName: 'Jane\'s Services',
        website: 'https://janeservices.com',
        phone: '+1234567890'
      }
    }

    const result = SignupSchema.safeParse(validData)
    expect(result.success).toBe(true)
  })

  it('should reject mismatched passwords', () => {
    const invalidData = {
      role: 'customer',
      firstName: 'John',
      lastName: 'Doe',
      email: 'john@example.com',
      password: 'password123',
      confirmPassword: 'different123',
      acceptTos: true
    }

    const result = SignupSchema.safeParse(invalidData)
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error?.issues?.[0]?.path).toEqual(['confirmPassword'])
    }
  })

  it('should reject business signup without business name', () => {
    const invalidData = {
      role: 'business',
      firstName: 'Jane',
      lastName: 'Smith',
      email: 'jane@example.com',
      password: 'password123',
      confirmPassword: 'password123',
      acceptTos: true
      // missing business object
    }

    const result = SignupSchema.safeParse(invalidData)
    expect(result.success).toBe(false)
  })

  it('should reject when ToS is not accepted', () => {
    const invalidData = {
      role: 'customer',
      firstName: 'John',
      lastName: 'Doe',
      email: 'john@example.com',
      password: 'password123',
      confirmPassword: 'password123',
      acceptTos: false
    }

    const result = SignupSchema.safeParse(invalidData)
    expect(result.success).toBe(false)
  })

  it('should reject invalid email', () => {
    const invalidData = {
      role: 'customer',
      firstName: 'John',
      lastName: 'Doe',
      email: 'invalid-email',
      password: 'password123',
      confirmPassword: 'password123',
      acceptTos: true
    }

    const result = SignupSchema.safeParse(invalidData)
    expect(result.success).toBe(false)
  })

  it('should reject short password', () => {
    const invalidData = {
      role: 'customer',
      firstName: 'John',
      lastName: 'Doe',
      email: 'john@example.com',
      password: '123',
      confirmPassword: '123',
      acceptTos: true
    }

    const result = SignupSchema.safeParse(invalidData)
    expect(result.success).toBe(false)
  })

  it('should reject invalid website URL', () => {
    const invalidData = {
      role: 'business',
      firstName: 'Jane',
      lastName: 'Smith',
      email: 'jane@example.com',
      password: 'password123',
      confirmPassword: 'password123',
      acceptTos: true,
      business: {
        businessName: 'Jane\'s Services',
        website: 'not-a-valid-url',
        phone: '+1234567890'
      }
    }

    const result = SignupSchema.safeParse(invalidData)
    expect(result.success).toBe(false)
  })
})
