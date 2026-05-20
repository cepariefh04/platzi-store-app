<template>
  <div class="w-full">
    <label v-if="label" class="block text-sm font-semibold text-navy-primary-800 mb-1.5">{{
      label
    }}</label>
    <input
      :type="type"
      :value="modelValue"
      @input="$emit('update:modelValue', $event.target.value)"
      v-bind="$attrs"
      class="w-full px-4 py-2.5 border border-navy-primary-200 rounded-xl focus:ring-2 focus:ring-navy-primary-500 focus:border-navy-primary-500 outline-none transition disabled:bg-navy-primary-100 disabled:cursor-not-allowed placeholder:text-navy-primary-300"
      :class="{ 'border-red-500 focus:ring-red-500 focus:border-red-500': error }"
    />
    <p v-if="error" class="text-xs text-red-600 mt-1.5 font-medium">{{ error }}</p>
  </div>
</template>

<script setup>
defineProps({
  label: String,
  modelValue: [String, Number],
  type: { type: String, default: 'text' },
  error: String,
})
defineEmits(['update:modelValue'])
</script>
