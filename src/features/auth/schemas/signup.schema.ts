import { z } from 'zod'

export const SignupSchema = z.object({
  role: z.enum(['customer', 'business']).default('customer'),
  firstName: z.string().min(1).max(80),
  lastName: z.string().min(1).max(80),
  email: z.string().email(),
  password: z.string().min(8),
  confirmPassword: z.string().min(8),
  acceptTos: z.literal(true),
  marketingOptIn: z.boolean().optional(),
  business: z.object({
    businessName: z.string().min(2).max(120),
    website: z.string().url().optional(),
    phone: z.string().optional()
  }).optional()
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Passwords must match',
  path: ['confirmPassword']
}).refine((data) => {
  if (data.role === 'business') {
    return data.business && data.business.businessName
  }
  return true
}, {
  message: 'Business name is required for business accounts',
  path: ['business', 'businessName']
})

export type SignupInput = z.infer<typeof SignupSchema>
