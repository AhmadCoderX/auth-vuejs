<template>
  <div class="flex items-start">
    <div class="flex items-center h-5">
      <input
        id="acceptTos"
        v-model="value"
        name="acceptTos"
        type="checkbox"
        class="focus:ring-blue-500 h-4 w-4 text-blue-600 border-gray-300 rounded"
        :class="{ 'border-red-300': errorMessage }"
        :aria-invalid="!!errorMessage"
        :aria-describedby="errorMessage ? 'tos-error' : undefined"
      />
    </div>
    <div class="ml-3 text-sm">
      <label for="acceptTos" class="font-medium text-gray-700">
        I accept the
        <a href="/terms" target="_blank" class="text-blue-600 hover:text-blue-500">
          Terms of Service
        </a>
        and
        <a href="/privacy" target="_blank" class="text-blue-600 hover:text-blue-500">
          Privacy Policy
        </a>
      </label>
      <p v-if="errorMessage" id="tos-error" class="mt-1 text-sm text-red-600" role="alert">
        {{ errorMessage }}
      </p>
    </div>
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
