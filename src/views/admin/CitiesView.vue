<template>
  <div>
    <h1 class="text-2xl font-bold text-deep-rose mb-6">إدارة المدن</h1>

    <div class="bg-white rounded-xl shadow overflow-hidden">
      <table class="w-full text-sm">
        <thead class="bg-soft-pink text-deep-rose">
          <tr>
            <th class="p-3 text-right">#</th>
            <th class="p-3 text-right">المدينة</th>
            <th class="p-3 text-right">رسوم التوصيل</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="c in cities" :key="c.id" class="border-t">
            <td class="p-3 text-muted">{{ c.id }}</td>
            <td class="p-3 font-medium">{{ c.name }}</td>
            <td class="p-3 font-bold text-rose-pink">{{ c.deliveryFee }} ₪</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { cities } from '@/data/cities'
</script>
