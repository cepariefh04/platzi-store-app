<template>
  <div class="flex flex-col items-center justify-center py-24 gap-4 animate-fade-in">
    <div class="w-16 h-16 bg-ink-100 flex items-center justify-center text-2xl">
      {{ icon }}
    </div>
    <div class="text-center">
      <h3 class="font-display font-700 text-ink-800 text-lg mb-1">{{ title }}</h3>
      <p class="text-sm font-body text-ink-400 max-w-xs">{{ description }}</p>
    </div>
    <slot />
  </div>
</template>

<script setup>
defineProps({
  icon: { type: String, default: '📭' },
  title: { type: String, default: 'Tidak ada data' },
  description: { type: String, default: 'Belum ada item untuk ditampilkan.' },
})
</script>
