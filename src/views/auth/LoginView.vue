<template>
  <div class="sm:mx-auto w-full max-w-md">
    <h2 class="text-center text-3xl font-extrabold tracking-tighter text-navy-primary-900">
      Masuk ke akun Anda
    </h2>
    <p class="mt-3 text-center text-sm text-navy-primary-600">
      Gunakan kredensial akun Platzi API Anda
    </p>
  </div>

  <div class="mt-10 sm:mx-auto w-full max-w-md">
    <div
      class="bg-white py-10 px-6 shadow-xl sm:rounded-2xl sm:px-12 border border-navy-primary-100"
    >
      <form class="space-y-7" @submit.prevent="handleSubmit">
        <BaseInput
          label="Alamat Email"
          v-model="form.username"
          type="email"
          placeholder="john@mail.com"
          :error="errors.username"
          :disabled="loading"
        />

        <BaseInput
          label="Kata Sandi"
          v-model="form.password"
          type="password"
          placeholder="••••••••"
          :error="errors.password"
          :disabled="loading"
        />

        <div>
          <BaseButton type="submit" :loading="loading">Masuk</BaseButton>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
/* (Sama seperti sebelumnya, tidak ada perubahan kode JS) */
import BaseButton from '@/components/ui/BaseButton.vue'
import BaseInput from '@/components/ui/BaseInput.vue'
import { useNotification } from '@/composables/useNotification'
import { useAuthStore } from '@/stores/auth'
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'

const authStore = useAuthStore()
const router = useRouter()
const { showNotification } = useNotification()

const loading = ref(false)
const form = reactive({ username: '', password: '' })
const errors = reactive({ username: '', password: '' })

function validate() {
  let isValid = true
  errors.username = ''
  errors.password = ''

  if (!form.username) {
    errors.username = 'Email wajib diisi'
    isValid = false
  }
  if (!form.password) {
    errors.password = 'Kata sandi wajib diisi'
    isValid = false
  }
  return isValid
}

async function handleSubmit() {
  if (!validate()) return

  loading.value = true
  try {
    await authStore.login(form.username, form.password)
    showNotification('Login berhasil! Selamat datang.')
    router.push({ name: 'products' })
  } catch (error) {
    showNotification(
      error.response?.data?.message || 'Gagal masuk. Periksa kembali email dan password Anda.',
      'error',
    )
  } finally {
    loading.value = false
  }
}
</script>
