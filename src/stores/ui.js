import { defineStore } from 'pinia'

export const useUIStore = defineStore('ui', {
  state: () => ({
    toasts: [],
    loading: false,
  }),
  actions: {
    toast(message, type = 'info', duration = 3000) {
      const id = Date.now() + Math.random()
      this.toasts.push({ id, message, type })
      setTimeout(() => {
        this.toasts = this.toasts.filter((t) => t.id !== id)
      }, duration)
    },
    success(m) { this.toast(m, 'success') },
    error(m)   { this.toast(m, 'error') },
    info(m)    { this.toast(m, 'info') },
    setLoading(v) { this.loading = v },
  },
})
