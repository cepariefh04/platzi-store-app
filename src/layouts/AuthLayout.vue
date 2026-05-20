<template>
  <div
    class="min-h-screen bg-navy-primary-50 flex flex-col justify-center py-16 sm:px-6 lg:px-8 relative"
  >
    <div
      v-if="notification"
      class="absolute top-6 right-6 z-50 max-w-sm w-full p-5 rounded-2xl shadow-xl border text-sm font-semibold"
      :class="
        notification.type === 'success'
          ? 'bg-green-50 border-green-200 text-green-900'
          : 'bg-red-50 border-red-200 text-red-900'
      "
    >
      {{ notification.message }}
    </div>
    <router-view />
  </div>
</template>

<script setup>
import { useNotification } from '@/composables/useNotification'
const { notification } = useNotification()
</script>
