<template>
  <div class="max-w-2xl mx-auto">
    <div class="md:flex md:items-center md:justify-between mb-6">
      <div class="flex-1 min-w-0">
        <h2 class="text-2xl font-bold leading-7 text-gray-900 sm:text-3xl sm:truncate">
          Tambah Produk Baru
        </h2>
      </div>
    </div>

    <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-6 sm:p-8">
      <form @submit.prevent="handleSubmit" class="space-y-6">
        <BaseInput
          label="Nama Produk"
          v-model="form.title"
          placeholder="Masukkan nama produk"
          :error="errors.title"
          :disabled="loading"
        />

        <BaseInput
          label="Harga ($)"
          v-model.number="form.price"
          type="number"
          placeholder="Masukkan harga produk"
          :error="errors.price"
          :disabled="loading"
        />

        <BaseSelect
          label="Kategori"
          v-model="form.categoryId"
          :options="productStore.categories"
          placeholder="Pilih kategori produk"
          :error="errors.categoryId"
          :disabled="loading"
        />

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Deskripsi</label>
          <textarea
            v-model="form.description"
            rows="4"
            placeholder="Masukkan deskripsi lengkap produk (opsional)"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-navy-primary-500 focus:border-navy-primary-500 outline-none transition disabled:bg-gray-100"
            :disabled="loading"
          ></textarea>
        </div>

        <BaseInput
          label="URL Gambar Utama"
          v-model="imageUrl"
          placeholder="[https://example.com/image.jpg](https://example.com/image.jpg) (opsional)"
          :disabled="loading"
        />

        <div class="flex justify-end space-x-3 pt-4 border-t border-gray-100">
          <button
            type="button"
            @click="resetForm"
            :disabled="loading"
            class="px-4 py-2 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition disabled:opacity-50"
          >
            Reset
          </button>
          <div class="w-44">
            <BaseButton type="submit" :loading="loading">Simpan Produk</BaseButton>
          </div>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import BaseButton from '@/components/ui/BaseButton.vue'
import BaseInput from '@/components/ui/BaseInput.vue'
import BaseSelect from '@/components/ui/BaseSelect.vue'
import { useNotification } from '@/composables/useNotification'
import { useProductStore } from '@/stores/product'
import { onMounted, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'

const productStore = useProductStore()
const router = useRouter()
const { showNotification } = useNotification()

const loading = ref(false)
const imageUrl = ref('')

const form = reactive({
  title: '',
  price: null,
  description: '',
  categoryId: '',
  images: [],
})

const errors = reactive({
  title: '',
  price: '',
  categoryId: '',
})

onMounted(() => {
  productStore.fetchCategories()
})

function validate() {
  let isValid = true
  errors.title = ''
  errors.price = ''
  errors.categoryId = ''

  if (!form.title) {
    errors.title = 'Nama produk wajib diisi'
    isValid = false
  } else if (form.title.length > 150) {
    errors.title = 'Nama produk tidak boleh lebih dari 150 karakter'
    isValid = false
  }

  if (form.price === null || form.price === '') {
    errors.price = 'Harga wajib diisi'
    isValid = false
  } else if (isNaN(Number(form.price)) || Number(form.price) <= 0) {
    errors.price = 'Harga harus berupa angka valid lebih dari 0'
    isValid = false
  }

  if (!form.categoryId) {
    errors.categoryId = 'Kategori wajib dipilih'
    isValid = false
  }

  return isValid
}

async function handleSubmit() {
  if (!validate()) return

  loading.value = true
  form.images = imageUrl.value
    ? [imageUrl.value]
    : [
        '[https://placehold.co/600x600?text=Default+Product](https://placehold.co/600x600?text=Default+Product)',
      ]

  try {
    const payload = {
      title: form.title,
      price: Number(form.price),
      description: form.description || 'No description provided',
      categoryId: Number(form.categoryId),
      images: form.images,
    }

    await productStore.addProduct(payload)
    showNotification('Produk berhasil ditambahkan ke lokal state!')
    router.push({ name: 'products' })
  } catch (error) {
    showNotification('Gagal menambahkan produk ke server API.', 'error')
  } finally {
    loading.value = false
  }
}

function resetForm() {
  form.title = ''
  form.price = null
  form.description = ''
  form.categoryId = ''
  form.images = []
  imageUrl.value = ''
  errors.title = ''
  errors.price = ''
  errors.categoryId = ''
}
</script>
