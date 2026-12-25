<template>
  <div>
    <h1 class="text-2xl font-bold text-deep-rose mb-6">إدارة الطلبات</h1>

    <div class="bg-white rounded-xl shadow overflow-hidden">
      <table class="w-full text-sm">
        <thead class="bg-soft-pink text-deep-rose">
          <tr>
            <th class="p-3 text-right">رقم الطلب</th>
            <th class="p-3 text-right">الزبون</th>
            <th class="p-3 text-right">الإجمالي</th>
            <th class="p-3 text-right">الحالة</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="o in orders.list" :key="o.id" class="border-t">
            <td class="p-3 font-bold">{{ o.orderNumber }}</td>
            <td class="p-3">{{ o.customerName }}</td>
            <td class="p-3 font-bold text-rose-pink">{{ o.total }} ₪</td>
            <td class="p-3">
              <span class="badge bg-soft-pink text-deep-rose">{{ statusLabel(o.status) }}</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { useOrdersStore } from '@/stores/orders'
import { statusLabel } from '@/data/statuses'

const orders = useOrdersStore()
</script>
