import { categoryService } from '@/services/category'
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useCategoryStore = defineStore('category', () => {
  const categories = ref([])
  const isLoading = ref(false)

  async function fetchCategories() {
    if (categories.value.length > 0) return
    isLoading.value = true
    try {
      categories.value = await categoryService.getAll()
    } finally {
      isLoading.value = false
    }
  }

  return { categories, isLoading, fetchCategories }
})
