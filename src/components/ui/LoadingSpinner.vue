<template>
  <div class="flex flex-col items-center justify-center py-24 gap-4">
    <div class="relative w-12 h-12">
      <div class="absolute inset-0 border-4 border-ink-100"></div>
      <div class="absolute inset-0 border-4 border-transparent border-t-ink-900 animate-spin"></div>
    </div>
    <p v-if="text" class="text-sm font-body text-ink-400 tracking-wide">{{ text }}</p>
  </div>
</template>

<script setup>
defineProps({
  text: { type: String, default: 'Memuat...' },
})
</script>
