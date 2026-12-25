<template>
  <div>
    <h1 class="text-2xl font-bold text-deep-rose mb-6">لوحة المشرف</h1>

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
        <div class="text-3xl mb-2">🏙️</div>
        <p class="text-muted text-sm">المدن</p>
        <p class="text-2xl font-bold text-rose-pink">{{ cities.length }}</p>
      </div>
      <div class="bg-white rounded-xl shadow p-5">
        <div class="text-3xl mb-2">👥</div>
        <p class="text-muted text-sm">المستخدمون</p>
        <p class="text-2xl font-bold text-rose-pink">2</p>
      </div>
    </div>

    <div class="bg-white rounded-xl shadow p-5">
      <h2 class="font-bold text-lg text-deep-rose mb-4">ملخص النظام</h2>
      <p class="text-muted text-sm">مرحباً بك في لوحة إدارة «نسمة». يمكنك إدارة المنتجات، الطلبات، المدن والإعدادات من القائمة الجانبية.</p>
    </div>
  </div>
</template>

<script setup>
import { useProductsStore } from '@/stores/products'
import { useOrdersStore } from '@/stores/orders'
import { cities } from '@/data/cities'

const products = useProductsStore()
const orders = useOrdersStore()
</script>
