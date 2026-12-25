<template>
  <div>
    <h1 class="text-2xl font-bold text-deep-rose mb-6">لوحة التحكم</h1>

    <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
      <div class="bg-white rounded-xl shadow p-5">
        <div class="text-3xl mb-2">🌸</div>
        <p class="text-muted text-sm">المنتجات</p>
        <p class="text-2xl font-bold text-rose-pink">{{ products.list.length }}</p>
      </div>
      <div class="bg-white rounded-xl shadow p-5">
        <div class="text-3xl mb-2">📦</div>
        <p class="text-muted text-sm">الطلبات</p>
        <p class="text-2xl font-bold text-rose-pink">{{ orders.list.length }}</p>
      </div>
      <div class="bg-white rounded-xl shadow p-5">
        <div class="text-3xl mb-2">⏳</div>
        <p class="text-muted text-sm">قيد الانتظار</p>
        <p class="text-2xl font-bold text-rose-pink">{{ pending }}</p>
      </div>
      <div class="bg-white rounded-xl shadow p-5">
        <div class="text-3xl mb-2">💰</div>
        <p class="text-muted text-sm">المبيعات</p>
        <p class="text-2xl font-bold text-rose-pink">{{ totalSales }} ₪</p>
      </div>
    </div>

    <div class="bg-white rounded-xl shadow p-5">
      <h2 class="font-bold text-lg text-deep-rose mb-4">أحدث الطلبات</h2>
      <div class="space-y-3">
        <div
          v-for="o in recentOrders"
          :key="o.id"
          class="flex items-center justify-between border-b pb-3 last:border-0"
        >
          <div>
            <p class="font-bold text-sm">{{ o.orderNumber }}</p>
            <p class="text-xs text-muted">{{ o.customerName }} - {{ o.total }} ₪</p>
          </div>
          <span class="badge bg-soft-pink text-deep-rose">{{ statusLabel(o.status) }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useProductsStore } from '@/stores/products'
import { useOrdersStore } from '@/stores/orders'
import { statusLabel } from '@/data/statuses'

const products = useProductsStore()
const orders = useOrdersStore()

const pending = computed(() => orders.list.filter(o => o.status === 'pending').length)
const totalSales = computed(() =>
  orders.list.filter(o => o.status === 'delivered').reduce((s, o) => s + o.total, 0)
)
const recentOrders = computed(() => orders.list.slice(0, 5))
</script>
