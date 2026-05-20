import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useNotificationStore = defineStore('notification', () => {
  const notifications = ref([])
  let nextId = 0

  function push(message, type = 'success', duration = 4000) {
    const id = nextId++
    notifications.value.push({ id, message, type })
    setTimeout(() => remove(id), duration)
  }

  function remove(id) {
    const index = notifications.value.findIndex((n) => n.id === id)
    if (index !== -1) notifications.value.splice(index, 1)
  }

  function success(message) {
    push(message, 'success')
  }

  function error(message) {
    push(message, 'error')
  }

  return { notifications, push, remove, success, error }
})
