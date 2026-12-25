import { defineStore } from 'pinia'
import api from '@/services/api'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: JSON.parse(localStorage.getItem('nasima_user') || 'null'),
    token: localStorage.getItem('nasima_token') || null,
  }),

  getters: {
    isAuthenticated: (s) => !!s.token && !!s.user,
    isAdmin: (s) => s.user?.role === 'admin',
    isStore: (s) => s.user?.role === 'store',
  },

  actions: {
    async login(username, password, role) {
      const { data } = await api.post('/auth/login', { username, password, role })
      this.user = data.user
      this.token = data.token
      localStorage.setItem('nasima_user', JSON.stringify(this.user))
      localStorage.setItem('nasima_token', this.token)
      return this.user
    },

    logout() {
      this.user = null
      this.token = null
      localStorage.removeItem('nasima_user')
      localStorage.removeItem('nasima_token')
    },
  },
})
