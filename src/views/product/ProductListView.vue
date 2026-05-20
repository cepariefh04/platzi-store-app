<template>
  <div class="space-y-8">
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
      <div class="relative max-w-lg w-full">
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Cari produk berdasarkan nama..."
          class="w-full pl-12 pr-5 py-3 border border-navy-primary-200 rounded-xl bg-white focus:ring-2 focus:ring-navy-primary-500 focus:border-navy-primary-500 outline-none transition shadow-inner placeholder:text-navy-primary-300"
        />
        <span class="absolute left-4 top-3.5 text-navy-primary-400">
          <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </span>
      </div>
    </div>

    <div
      v-if="productStore.loading"
      class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8"
    >
      <SkeletonCard v-for="n in 8" :key="n" />
    </div>

    <div
      v-else-if="filteredProducts.length === 0"
      class="flex flex-col items-center justify-center py-20 bg-white rounded-2xl border-2 border-dashed border-navy-primary-100 p-10 text-center shadow-inner"
    >
      <svg
        class="h-14 w-14 text-navy-primary-300 mb-4"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0a2 2 0 01-2 2H6a2 2 0 01-2-2m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
        />
      </svg>
      <h3 class="text-lg font-bold text-navy-primary-900">Produk tidak ditemukan</h3>
      <p class="text-sm text-navy-primary-600 mt-1.5">
        Coba kata kunci pencarian lain atau tambah produk baru.
      </p>
    </div>

    <div v-else class="space-y-10">
      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        <ProductCard v-for="product in paginatedProducts" :key="product.id" :product="product" />
      </div>

      <div v-if="totalPages > 1" class="flex items-center justify-center space-x-3 pt-6">
        <button
          @click="currentPage--"
          :disabled="currentPage === 1"
          class="px-4 py-2 rounded-xl border border-navy-primary-200 text-sm font-semibold bg-white text-navy-primary-800 hover:bg-navy-primary-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          Sebelumnya
        </button>
        <span class="text-sm text-navy-primary-700 font-medium"
          >Halaman {{ currentPage }} dari {{ totalPages }}</span
        >
        <button
          @click="currentPage++"
          :disabled="currentPage === totalPages"
          class="px-4 py-2 rounded-xl border border-navy-primary-200 text-sm font-semibold bg-white text-navy-primary-800 hover:bg-navy-primary-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          Selanjutnya
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
/* (Sama seperti sebelumnya, tidak ada perubahan kode JS) */
import ProductCard from '@/components/product/ProductCard.vue'
import SkeletonCard from '@/components/product/ProductSkeleton.vue'
import { useProductStore } from '@/stores/product'
import { computed, onMounted, ref, watch } from 'vue'

const productStore = useProductStore()
const searchQuery = ref('')
const currentPage = ref(1)
const itemsPerPage = 12

onMounted(() => {
  productStore.fetchProducts()
})

const filteredProducts = computed(() => {
  if (!searchQuery.value) return productStore.products
  return productStore.products.filter((product) =>
    product.title.toLowerCase().includes(searchQuery.value.toLowerCase()),
  )
})

const totalPages = computed(() => {
  return Math.ceil(filteredProducts.value.length / itemsPerPage)
})

const paginatedProducts = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  const end = start + itemsPerPage
  return filteredProducts.value.slice(start, end)
})

watch(searchQuery, () => {
  currentPage.value = 1
})
</script>
