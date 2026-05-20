import { authService } from '@/services/auth'
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const token = ref(localStorage.getItem('auth_token') || null)

  async function login(username, password) {
    const data = await authService.login({ email: username, password })
    token.value = data.access_token
    localStorage.setItem('auth_token', data.access_token)
    await getProfile()
  }

  async function getProfile() {
    try {
      user.value = await authService.getProfile()
    } catch (error) {
      logout()
    }
  }

  function logout() {
    user.value = null
    token.value = null
    localStorage.removeItem('auth_token')
  }

  return { user, token, login, logout, getProfile }
})
