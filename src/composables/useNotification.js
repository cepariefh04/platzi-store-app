import { ref } from 'vue'

const notification = ref(null)

export function useNotification() {
  function showNotification(message, type = 'success') {
    notification.value = { message, type }
    setTimeout(() => {
      notification.value = null
    }, 4000)
  }

  return { notification, showNotification }
}
