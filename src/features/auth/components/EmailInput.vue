<template>
  <div>
    <label for="email" class="block text-sm font-medium text-gray-700">
      Email address
    </label>
    <div class="mt-1">
      <input
        id="email"
        v-model="value"
        name="email"
        type="email"
        autocomplete="email"
        required
        class="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
        :class="{ 'border-red-300 focus:ring-red-500 focus:border-red-500': errorMessage }"
        :aria-invalid="!!errorMessage"
        :aria-describedby="errorMessage ? `${name}-error` : undefined"
      />
    </div>
    <p v-if="errorMessage" :id="`${name}-error`" class="mt-2 text-sm text-red-600" role="alert">
      {{ errorMessage }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { useField } from 'vee-validate'

interface Props {
  name: string
}

const props = defineProps<Props>()

const { value, errorMessage } = useField(() => props.name)
</script>
