import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { createRouter, createWebHistory } from 'vue-router'
import { ref } from 'vue'
import LoginPage from '../LoginPage.vue'

// Mock VeeValidate to prevent validation errors in tests
vi.mock('vee-validate', () => ({
  Form: {
    name: 'Form',
    template: '<form><slot /></form>',
    props: ['validationSchema', 'onSubmit']
  },
  Field: {
    name: 'Field',
    template: '<input v-bind="$attrs" />',
    props: ['name', 'type', 'autocomplete', 'placeholder', 'class', 'id']
  },
  ErrorMessage: {
    name: 'ErrorMessage',
    template: '<span></span>',
    props: ['name', 'class']
  },
  useField: () => ({
    value: ref(''),
    errorMessage: ref('')
  })
}))

// Mock the auth store
const mockAuthStore = {
  user: null,
  loading: false,
  error: null as string | null,
  login: vi.fn()
}

vi.mock('../../stores/auth.store', () => ({
  useAuthStore: () => mockAuthStore
}))

// Mock router
const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/login', component: LoginPage },
    { path: '/dashboard', component: { template: '<div>Dashboard</div>' } }
  ]
})

describe('LoginPage', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    vi.clearAllMocks()
  })

  it('renders login form correctly', () => {
    const wrapper = mount(LoginPage, {
      global: {
        plugins: [router]
      }
    })

    expect(wrapper.find('h2').text()).toBe('Sign in to your account')
    expect(wrapper.find('button[type="submit"]').exists()).toBe(true)
    expect(wrapper.text()).toContain('Email address')
    expect(wrapper.text()).toContain('Password')
  })

  it('shows error message when auth store has error', () => {
    mockAuthStore.error = 'Invalid credentials'
    
    const wrapper = mount(LoginPage, {
      global: {
        plugins: [router]
      }
    })

    expect(wrapper.text()).toContain('Invalid credentials')
  })

  it('shows loading state when auth store is loading', () => {
    mockAuthStore.loading = true
    
    const wrapper = mount(LoginPage, {
      global: {
        plugins: [router]
      }
    })

    const submitButton = wrapper.find('button[type="submit"]')
    expect(submitButton.attributes('disabled')).toBeDefined()
    expect(submitButton.text()).toContain('Signing in...')
  })

  it('has proper accessibility attributes', () => {
    const wrapper = mount(LoginPage, {
      global: {
        plugins: [router]
      }
    })

    // Check that labels exist
    expect(wrapper.find('label[for="email"]').exists()).toBe(true)
    expect(wrapper.find('label[for="password"]').exists()).toBe(true)
    
    // Check that form has proper structure
    expect(wrapper.find('form').exists()).toBe(true)
    expect(wrapper.find('button[type="submit"]').exists()).toBe(true)
  })

  it('has links to signup and forgot password', () => {
    const wrapper = mount(LoginPage, {
      global: {
        plugins: [router]
      }
    })

    expect(wrapper.find('a[href="/signup"]').exists()).toBe(true)
    expect(wrapper.find('a[href="/forgot"]').exists()).toBe(true)
  })
})
