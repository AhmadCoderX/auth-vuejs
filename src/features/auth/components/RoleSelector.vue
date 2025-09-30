<template>
  <div>
    <label class="block text-sm font-medium text-gray-700 mb-3">
      Account Type
    </label>
    <div class="space-y-3">
      <label
        v-for="role in roles"
        :key="role.value"
        class="relative flex cursor-pointer rounded-lg p-4 focus:outline-none"
        :class="{
          'ring-2 ring-blue-500 bg-blue-50': value === role.value,
          'ring-1 ring-gray-300 bg-white': value !== role.value
        }"
      >
        <input
          v-model="value"
          type="radio"
          :value="role.value"
          class="sr-only"
          :aria-describedby="`${role.value}-description`"
        />
        <div class="flex flex-1">
          <div class="flex items-center">
            <div class="text-sm">
              <div class="font-medium text-gray-900">
                {{ role.label }}
              </div>
              <div :id="`${role.value}-description`" class="text-gray-500">
                {{ role.description }}
              </div>
            </div>
          </div>
          <div
            v-if="value === role.value"
            class="flex-shrink-0 text-blue-600"
            aria-hidden="true"
          >
            <CheckIcon class="h-5 w-5" />
          </div>
        </div>
      </label>
    </div>
    <p v-if="errorMessage" class="mt-2 text-sm text-red-600" role="alert">
      {{ errorMessage }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { useField } from 'vee-validate'
import { CheckIcon } from '@heroicons/vue/24/outline'

interface Props {
  name: string
}

const props = defineProps<Props>()

const { value, errorMessage } = useField(() => props.name)

const roles = [
  {
    value: 'customer',
    label: 'Customer',
    description: 'I want to book services from businesses'
  },
  {
    value: 'business',
    label: 'Business',
    description: 'I want to list and sell my services'
  }
]
</script>
