import { defineStore } from 'pinia'

const STORAGE_KEY = 'nasima_cart'

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'),
  }),

  getters: {
    count: (s) => s.items.reduce((t, i) => t + i.qty, 0),
    subtotal: (s) => s.items.reduce((t, i) => t + i.price * i.qty, 0),
    isEmpty: (s) => s.items.length === 0,
  },

  actions: {
    persist() {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.items))
    },

    add(product, qty = 1) {
      const existing = this.items.find((i) => i.productId === product.id)
      if (existing) {
        existing.qty += qty
      } else {
        this.items.push({
          productId: product.id,
          name: product.name,
          price: product.price,
          icon: product.icon || '🌸',
          qty,
        })
      }
      this.persist()
    },

    updateQty(productId, qty) {
      const item = this.items.find((i) => i.productId === productId)
      if (!item) return
      if (qty <= 0) return this.remove(productId)
      item.qty = qty
      this.persist()
    },

    remove(productId) {
      this.items = this.items.filter((i) => i.productId !== productId)
      this.persist()
    },

    clear() {
      this.items = []
      this.persist()
    },
  },
})
