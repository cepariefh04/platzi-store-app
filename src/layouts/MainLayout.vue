<template>
  <div class="min-h-screen flex flex-col bg-navy-primary-50">
    <header class="bg-white border-b border-navy-primary-100 sticky top-0 z-50 shadow-sm">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <router-link to="/" class="text-2xl font-extrabold text-navy-primary-900 tracking-tighter"
          >Platzi<span class="text-pink-pastel-500">Store</span></router-link
        >
        <nav class="flex items-center space-x-5">
          <router-link
            to="/"
            class="text-sm font-semibold text-navy-primary-700 hover:text-navy-primary-900 transition-colors"
            >Beranda</router-link
          >
          <router-link
            v-if="authStore.token"
            to="/products/add"
            class="text-sm font-semibold text-navy-primary-700 hover:text-navy-primary-900 transition-colors"
            >Tambah Produk</router-link
          >
          <div
            v-if="authStore.token"
            class="flex items-center space-x-4 pl-5 border-l border-navy-primary-200"
          >
            <span class="text-sm text-navy-primary-700 font-medium hidden sm:inline">{{
              authStore.user?.name
            }}</span>
            <button
              @click="handleLogout"
              class="text-sm font-bold text-navy-primary-900 hover:text-pink-pastel-600 transition-colors"
            >
              Keluar
            </button>
          </div>
          <router-link
            v-else
            to="/auth/login"
            class="text-sm font-semibold text-white bg-navy-primary-800 hover:bg-navy-primary-900 px-5 py-2.5 rounded-xl transition-colors shadow-sm"
            >Masuk</router-link
          >
        </nav>
      </div>
    </header>

    <main class="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 relative">
      <div
        v-if="notification"
        class="fixed top-20 right-4 z-50 max-w-sm w-full p-5 rounded-2xl shadow-xl border text-sm font-semibold transform transition-all duration-300"
        :class="
          notification.type === 'success'
            ? 'bg-green-50 border-green-200 text-green-900'
            : 'bg-red-50 border-red-200 text-red-900'
        "
      >
        {{ notification.message }}
      </div>
      <router-view />
    </main>
  </div>
</template>

<script setup>
import { useNotification } from '@/composables/useNotification'
import { useAuthStore } from '@/stores/auth'
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'

const authStore = useAuthStore()
const router = useRouter()
const { notification } = useNotification()

onMounted(() => {
  if (authStore.token && !authStore.user) {
    authStore.getProfile()
  }
})

function handleLogout() {
  authStore.logout()
  router.push('/')
}
</script>
