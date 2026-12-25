<template>
  <div>
    <h1 class="text-2xl font-bold text-deep-rose mb-6">مراجعة المنتجات</h1>

    <div class="bg-white rounded-xl shadow overflow-hidden">
      <table class="w-full text-sm">
        <thead class="bg-soft-pink text-deep-rose">
          <tr>
            <th class="p-3 text-right">المنتج</th>
            <th class="p-3 text-right">التصنيف</th>
            <th class="p-3 text-right">السعر</th>
            <th class="p-3 text-right">الحالة</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="p in products.list" :key="p.id" class="border-t">
            <td class="p-3">
              <div class="flex items-center gap-2">
                <span class="text-2xl">{{ p.icon }}</span>
                <span class="font-medium">{{ p.name }}</span>
              </div>
            </td>
            <td class="p-3 text-muted">{{ products.categoryName(p.categoryId) }}</td>
            <td class="p-3 font-bold text-rose-pink">{{ p.price }} ₪</td>
            <td class="p-3">
              <span v-if="p.available" class="badge bg-green-100 text-green-700">معتمد</span>
              <span v-else class="badge bg-red-100 text-red-600">مخفي</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { useProductsStore } from '@/stores/products'
const products = useProductsStore()
</script>
