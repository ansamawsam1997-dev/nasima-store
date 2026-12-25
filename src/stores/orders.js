import { defineStore } from 'pinia'
import api from '@/services/api'
import { orders as dummyOrders } from '@/data/orders'

export const useOrdersStore = defineStore('orders', {
  state: () => ({
    list: [...dummyOrders],
    current: null,
    trackedOrder: null,
    loading: false,
  }),

  actions: {
    async fetchAll() {
      this.loading = true
      try {
        const { data } = await api.get('/admin/orders')
        this.list = data
      } catch (e) {
        console.warn('فشل جلب الطلبات من API — نستخدم البيانات التجريبية')
      } finally {
        this.loading = false
      }
    },

    getById(id) {
      return this.list.find(o => o.id === Number(id)) || null
    },

    async track(orderNumber, phone) {
      this.loading = true
      try {
        const { data } = await api.get('/orders/track', {
          params: { orderNumber, phone },
        })
        this.trackedOrder = data
        return data
      } catch (e) {
        return null
      } finally {
        this.loading = false
      }
    },

    async create(payload) {
      const { data } = await api.post('/orders', payload)
      this.list.unshift(data)
      return data
    },

    async updateStatus(id, newStatus) {
      const { data } = await api.patch(`/admin/orders/${id}/status`, { status: newStatus })
      const idx = this.list.findIndex(o => o.id === Number(id))
      if (idx !== -1) this.list[idx] = data
      if (this.current?.id === Number(id)) this.current = data
      return data
    },
  },
})
