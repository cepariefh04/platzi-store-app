import api from './api'

export const productService = {
  async getProducts(params) {
    const response = await api.get('/products', { params })
    return response.data
  },
  async createProduct(payload) {
    const response = await api.post('/products', payload)
    return response.data
  },
  async getCategories() {
    const response = await api.get('/categories')
    return response.data
  },
}
