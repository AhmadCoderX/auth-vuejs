<template>
  <AuthCard title="Create your account" subtitle="Join our marketplace today">
    <Form @submit="onSubmit" v-slot="{ isSubmitting, values }">
      <div class="space-y-6">
        <!-- Global Error Display -->
        <div v-if="authStore.error" class="rounded-md bg-red-50 p-4">
          <div class="flex">
            <div class="flex-shrink-0">
              <ExclamationTriangleIcon class="h-5 w-5 text-red-400" />
            </div>
            <div class="ml-3">
              <h3 class="text-sm font-medium text-red-800">
                {{ authStore.error }}
              </h3>
            </div>
          </div>
        </div>

        <!-- Role Selection -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-3">Account Type</label>
          <div class="space-y-3">
            <div class="flex items-center">
              <Field
                id="customer"
                name="role"
                type="radio"
                value="customer"
                class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
              />
              <label for="customer" class="ml-3 block text-sm font-medium text-gray-700">
                Customer
              </label>
            </div>
            <div class="flex items-center">
              <Field
                id="business"
                name="role"
                type="radio"
                value="business"
                class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
              />
              <label for="business" class="ml-3 block text-sm font-medium text-gray-700">
                Business
              </label>
            </div>
          </div>
          <ErrorMessage name="role" class="mt-2 text-sm text-red-600" />
        </div>

        <div class="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div>
            <label for="firstName" class="block text-sm font-medium text-gray-700 mb-2">First name</label>
            <Field
              id="firstName"
              name="firstName"
              type="text"
              autocomplete="given-name"
              placeholder="Enter your first name"
              class="mt-1 appearance-none block w-full px-4 py-3 border border-gray-300 rounded-lg placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white/50 backdrop-blur-sm"
            />
            <ErrorMessage name="firstName" class="mt-2 text-sm text-red-600" />
          </div>

          <div>
            <label for="lastName" class="block text-sm font-medium text-gray-700 mb-2">Last name</label>
            <Field
              id="lastName"
              name="lastName"
              type="text"
              autocomplete="family-name"
              placeholder="Enter your last name"
              class="mt-1 appearance-none block w-full px-4 py-3 border border-gray-300 rounded-lg placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white/50 backdrop-blur-sm"
            />
            <ErrorMessage name="lastName" class="mt-2 text-sm text-red-600" />
          </div>
        </div>

        <!-- Email Field -->
        <div>
          <label for="email" class="block text-sm font-medium text-gray-700 mb-2">
            Email address
          </label>
          <div class="mt-1">
            <Field
              id="email"
              name="email"
              type="email"
              autocomplete="email"
              placeholder="Enter your email"
              class="appearance-none block w-full px-4 py-3 border border-gray-300 rounded-lg placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white/50 backdrop-blur-sm"
            />
            <ErrorMessage name="email" class="mt-2 text-sm text-red-600" />
          </div>
        </div>

        <!-- Password Field -->
        <div>
          <label for="password" class="block text-sm font-medium text-gray-700 mb-2">
            Password
          </label>
          <div class="mt-1">
            <Field
              id="password"
              name="password"
              type="password"
              autocomplete="new-password"
              placeholder="Create a strong password"
              class="appearance-none block w-full px-4 py-3 border border-gray-300 rounded-lg placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white/50 backdrop-blur-sm"
            />
            <ErrorMessage name="password" class="mt-2 text-sm text-red-600" />
          </div>
          <p class="mt-2 text-sm text-gray-500">
            Must be at least 8 characters with a mix of letters, numbers, and symbols
          </p>
        </div>

        <!-- Confirm Password Field -->
        <div>
          <label for="confirmPassword" class="block text-sm font-medium text-gray-700 mb-2">
            Confirm Password
          </label>
          <div class="mt-1">
            <Field
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              autocomplete="new-password"
              placeholder="Confirm your password"
              class="appearance-none block w-full px-4 py-3 border border-gray-300 rounded-lg placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white/50 backdrop-blur-sm"
            />
            <ErrorMessage name="confirmPassword" class="mt-2 text-sm text-red-600" />
          </div>
        </div>

        <!-- Business Fields (conditional) -->
        <div v-if="values.role === 'business'" class="space-y-4 border-t border-gray-200 pt-6">
          <h3 class="text-lg font-medium text-gray-900 flex items-center">
            <svg class="w-5 h-5 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
            </svg>
            Business Information
          </h3>
          
          <div>
            <label for="businessName" class="block text-sm font-medium text-gray-700 mb-2">Business Name</label>
            <Field
              id="businessName"
              name="business.businessName"
              type="text"
              placeholder="Enter your business name"
              class="mt-1 appearance-none block w-full px-4 py-3 border border-gray-300 rounded-lg placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white/50 backdrop-blur-sm"
            />
            <ErrorMessage name="business.businessName" class="mt-2 text-sm text-red-600" />
          </div>

          <div>
            <label for="website" class="block text-sm font-medium text-gray-700 mb-2">Website (optional)</label>
            <Field
              id="website"
              name="business.website"
              type="url"
              placeholder="https://example.com"
              class="mt-1 appearance-none block w-full px-4 py-3 border border-gray-300 rounded-lg placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white/50 backdrop-blur-sm"
            />
            <ErrorMessage name="business.website" class="mt-2 text-sm text-red-600" />
          </div>

          <div>
            <label for="phone" class="block text-sm font-medium text-gray-700 mb-2">Phone (optional)</label>
            <Field
              id="phone"
              name="business.phone"
              type="tel"
              placeholder="+1 (555) 123-4567"
              class="mt-1 appearance-none block w-full px-4 py-3 border border-gray-300 rounded-lg placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white/50 backdrop-blur-sm"
            />
            <ErrorMessage name="business.phone" class="mt-2 text-sm text-red-600" />
          </div>
        </div>

        <!-- Terms of Service -->
        <div class="flex items-start">
          <div class="flex items-center h-5">
            <Field
              id="acceptTos"
              name="acceptTos"
              type="checkbox"
              class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
          </div>
          <div class="ml-3 text-sm">
            <label for="acceptTos" class="font-medium text-gray-700">
              I agree to the
              <a href="#" class="text-blue-600 hover:text-blue-500">Terms of Service</a>
              and
              <a href="#" class="text-blue-600 hover:text-blue-500">Privacy Policy</a>
            </label>
            <ErrorMessage name="acceptTos" class="mt-2 text-sm text-red-600" />
          </div>
        </div>

        <div class="flex items-center">
          <Field
            id="marketingOptIn"
            name="marketingOptIn"
            type="checkbox"
            class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
          />
          <label for="marketingOptIn" class="ml-2 block text-sm text-gray-900">
            I'd like to receive marketing emails and updates
          </label>
        </div>

        <div>
          <button
            type="submit"
            :disabled="isSubmitting || authStore.loading"
            class="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-lg text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transition-all duration-200"
          >
            <span v-if="isSubmitting || authStore.loading" class="absolute left-0 inset-y-0 flex items-center pl-4">
              <svg class="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            </span>
            {{ isSubmitting || authStore.loading ? 'Creating account...' : 'Create account' }}
          </button>
        </div>

        <div class="text-center">
          <p class="text-sm text-gray-600">
            Already have an account?
            <RouterLink to="/login" class="font-medium text-blue-600 hover:text-blue-500">
              Sign in
            </RouterLink>
          </p>
        </div>
      </div>
    </Form>
  </AuthCard>
</template>

<script setup lang="ts">
import { useRouter, useRoute } from 'vue-router'
import { Form, Field, ErrorMessage } from 'vee-validate'
import { ExclamationTriangleIcon } from '@heroicons/vue/24/outline'
import { useAuthStore } from '../stores/auth.store'
import AuthCard from '../components/AuthCard.vue'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

const onSubmit = async (values: any) => {
  const success = await authStore.register(values)
  if (success) {
    const next = route.query.next as string
    router.replace(next || '/dashboard')
  }
}
</script>
