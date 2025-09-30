<template>
  <div class="min-h-screen bg-gray-50">
    <div class="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
      <div class="px-4 py-6 sm:px-0">
        <div class="border-4 border-dashed border-gray-200 rounded-lg h-96 flex items-center justify-center">
          <div class="text-center">
            <h1 class="text-2xl font-bold text-gray-900 mb-4">Welcome to Dashboard!</h1>
            <p class="text-gray-600 mb-4">You are successfully logged in.</p>
            <div class="space-y-2">
              <p><strong>Email:</strong> {{ authStore.user?.email }}</p>
              <p><strong>Name:</strong> {{ authStore.user?.firstName }} {{ authStore.user?.lastName }}</p>
              <p><strong>Role:</strong> {{ authStore.user?.role }}</p>
            </div>
            <button
              @click="handleLogout"
              class="mt-4 bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useAuthStore } from '../features/auth/stores/auth.store'

const router = useRouter()
const authStore = useAuthStore()

const handleLogout = async () => {
  await authStore.logout()
  router.push('/login')
}
</script>
