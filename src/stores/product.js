import { productService } from '@/services/product'
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useProductStore = defineStore('product', () => {
  const products = ref([])
  const categories = ref([])
  const loading = ref(false)

  async function fetchProducts(params = {}) {
    loading.value = true
    try {
      products.value = await productService.getProducts(params)
    } finally {
      loading.value = false
    }
  }

  async function fetchCategories() {
    categories.value = await productService.getCategories()
  }

  async function addProduct(payload) {
    const newProduct = await productService.createProduct(payload)
    products.value = [newProduct, ...products.value]
    return newProduct
  }

  return { products, categories, loading, fetchProducts, fetchCategories, addProduct }
})
