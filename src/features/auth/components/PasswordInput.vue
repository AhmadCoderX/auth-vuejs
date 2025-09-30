<template>
  <div>
    <label :for="name" class="block text-sm font-medium text-gray-700">
      {{ label }}
    </label>
    <div class="mt-1 relative">
      <input
        :id="name"
        v-model="value"
        :name="name"
        :type="showPassword ? 'text' : 'password'"
        :autocomplete="autocomplete"
        required
        class="appearance-none block w-full px-3 py-2 pr-10 border border-gray-300 rounded-md placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
        :class="{ 'border-red-300 focus:ring-red-500 focus:border-red-500': errorMessage }"
        :aria-invalid="!!errorMessage"
        :aria-describedby="errorMessage ? `${name}-error` : undefined"
      />
      <button
        type="button"
        class="absolute inset-y-0 right-0 pr-3 flex items-center"
        @click="togglePassword"
      >
        <EyeIcon v-if="!showPassword" class="h-5 w-5 text-gray-400" />
        <EyeSlashIcon v-else class="h-5 w-5 text-gray-400" />
      </button>
    </div>
    <p v-if="errorMessage" :id="`${name}-error`" class="mt-2 text-sm text-red-600" role="alert">
      {{ errorMessage }}
    </p>
    <p v-if="hint" class="mt-2 text-sm text-gray-500">
      {{ hint }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useField } from 'vee-validate'
import { EyeIcon, EyeSlashIcon } from '@heroicons/vue/24/outline'

interface Props {
  name: string
  label?: string
  autocomplete?: string
  hint?: string
}

const props = withDefaults(defineProps<Props>(), {
  label: 'Password',
  autocomplete: 'current-password'
})

const { value, errorMessage } = useField(() => props.name)
const showPassword = ref(false)

const togglePassword = () => {
  showPassword.value = !showPassword.value
}
</script>
