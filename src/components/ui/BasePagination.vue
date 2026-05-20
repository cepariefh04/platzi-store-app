<template>
  <div v-if="totalPages > 1" class="flex items-center justify-center gap-1 mt-10">
    <button
      @click="$emit('change', currentPage - 1)"
      :disabled="currentPage === 1"
      class="w-9 h-9 flex items-center justify-center border-2 border-ink-200 text-ink-600 hover:border-ink-900 hover:text-ink-900 transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed font-display font-700 text-sm"
    >
      ←
    </button>

    <button
      v-for="page in visiblePages"
      :key="page"
      @click="page !== '...' && $emit('change', page)"
      :disabled="page === '...'"
      :class="[
        'w-9 h-9 flex items-center justify-center border-2 transition-all duration-200 font-display font-700 text-sm',
        page === currentPage
          ? 'bg-ink-900 border-ink-900 text-ink-50'
          : page === '...'
            ? 'border-transparent text-ink-400 cursor-default'
            : 'border-ink-200 text-ink-600 hover:border-ink-900 hover:text-ink-900',
      ]"
    >
      {{ page }}
    </button>

    <button
      @click="$emit('change', currentPage + 1)"
      :disabled="currentPage === totalPages"
      class="w-9 h-9 flex items-center justify-center border-2 border-ink-200 text-ink-600 hover:border-ink-900 hover:text-ink-900 transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed font-display font-700 text-sm"
    >
      →
    </button>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  currentPage: { type: Number, required: true },
  totalPages: { type: Number, required: true },
})

defineEmits(['change'])

const visiblePages = computed(() => {
  const pages = []
  const total = props.totalPages
  const current = props.currentPage

  if (total <= 7) {
    for (let i = 1; i <= total; i++) pages.push(i)
    return pages
  }

  pages.push(1)
  if (current > 3) pages.push('...')
  for (let i = Math.max(2, current - 1); i <= Math.min(total - 1, current + 1); i++) {
    pages.push(i)
  }
  if (current < total - 2) pages.push('...')
  pages.push(total)

  return pages
})
</script>
