<template>
  <div
    class="bg-white rounded-2xl border border-navy-primary-100 overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col h-full group"
  >
    <div class="w-full aspect-square bg-navy-primary-100 overflow-hidden relative">
      <img
        :src="cleanImageUrl(product.images[0])"
        :alt="product.title"
        class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        @error="handleImageError"
      />
      <span
        class="absolute top-4 left-4 bg-pink-pastel-100 text-pink-pastel-900 px-3 py-1 text-xs font-bold rounded-full border border-pink-pastel-200"
      >
        {{ product.category?.name }}
      </span>
    </div>
    <div class="p-5 flex flex-col flex-grow">
      <h3
        class="font-semibold text-navy-primary-900 line-clamp-2 mb-3 group-hover:text-pink-pastel-600 transition-colors"
      >
        {{ product.title }}
      </h3>
      <div class="mt-auto flex items-center justify-between pt-3">
        <span class="text-xl font-extrabold text-navy-primary-900">${{ product.price }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  product: { type: Object, required: true },
})

function cleanImageUrl(url) {
  if (!url) return 'https://placehold.co/600x600?text=No+Image'
  try {
    let clean = url.replace(/^\["?|"?\]$/g, '')
    if (clean.startsWith('["') || clean.startsWith('"')) {
      clean = JSON.parse(clean)[0]
    }
    return clean
  } catch (e) {
    return url
  }
}

function handleImageError(e) {
  e.target.src = 'https://placehold.co/600x600?text=Image+Not+Found'
}
</script>
