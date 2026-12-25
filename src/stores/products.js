import { defineStore } from 'pinia'
import api from '@/services/api'
import { products as dummyProducts } from '@/data/products'
import { categories } from '@/data/categories'

export const useProductsStore = defineStore('products', {
  state: () => ({
    list: [...dummyProducts], // fallback مؤقت حتى يتم التحميل من API
    current: null,
    categories,
    filters: { q: '', categoryId: null, available: null, sort: 'newest' },
    loading: false,
  }),

  getters: {
    featured: (s) => s.list.filter((p) => p.featured),
    available: (s) => s.list.filter((p) => p.available),
    filtered: (s) => {
      let list = [...s.list]
      const { q, categoryId, available, sort } = s.filters
      if (q) {
        const term = q.toLowerCase()
        list = list.filter(p => p.name.toLowerCase().includes(term) || p.description.toLowerCase().includes(term))
      }
      if (categoryId) list = list.filter(p => p.categoryId === categoryId)
      if (available === true)  list = list.filter(p => p.available)
      if (available === false) list = list.filter(p => !p.available)
      if (sort === 'price-asc')  list.sort((a, b) => a.price - b.price)
      if (sort === 'price-desc') list.sort((a, b) => b.price - a.price)
      if (sort === 'newest')     list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      if (sort === 'popular')    list.sort((a, b) => b.reviewsCount - a.reviewsCount)
      return list
    },
  },

  actions: {
    async fetchAll() {
      this.loading = true
      try {
        const { data } = await api.get('/products')
        this.list = data
      } catch (e) {
        console.warn('فشل تحميل المنتجات من API — نستخدم البيانات التجريبية')
      } finally {
        this.loading = false
      }
    },
    getById(id) {
      return this.list.find(p => p.id === Number(id)) || null
    },
    setFilter(key, value) { this.filters[key] = value },
    resetFilters() { this.filters = { q: '', categoryId: null, available: null, sort: 'newest' } },
    categoryName(id) { return this.categories.find(c => c.id === id)?.name || '' },
  },
})
