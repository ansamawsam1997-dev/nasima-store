<template>
  <div class="max-w-2xl mx-auto px-4 py-8">
    <h1 class="text-3xl font-bold text-deep-rose text-center mb-2">تتبع الطلب</h1>
    <p class="text-muted text-center text-sm mb-6">أدخل رقم الطلب ورقم الهاتف لعرض حالة طلبك</p>

    <div class="bg-white rounded-xl shadow p-5 mb-6 space-y-3">
      <input v-model="orderNumber" class="input-field" placeholder="رقم الطلب (مثال: NS-2025-0001)" />
      <input v-model="phone" class="input-field" placeholder="رقم الهاتف" />
      <button @click="track" class="btn-primary w-full">تتبع</button>
    </div>

    <div v-if="error" class="bg-red-50 text-red-600 rounded-xl p-4 text-center text-sm">
      {{ error }}
    </div>

    <div v-if="order" class="bg-white rounded-xl shadow p-6">
      <div class="flex justify-between items-center mb-4">
        <div>
          <p class="text-xs text-muted">رقم الطلب</p>
          <p class="font-bold text-rose-pink">{{ order.orderNumber }}</p>
        </div>
        <span class="badge bg-soft-pink text-deep-rose">
          {{ statusLabel(order.status) }}
        </span>
      </div>

      <div class="border-t pt-4">
        <h3 class="font-bold text-deep-rose mb-3">تاريخ الحالة</h3>
        <div class="space-y-2">
          <div
            v-for="(h, idx) in order.statusHistory"
            :key="idx"
            class="flex items-center gap-3 text-sm"
          >
            <span class="w-2 h-2 rounded-full bg-rose-pink"></span>
            <span class="font-medium">{{ statusLabel(h.status) }}</span>
            <span class="text-muted text-xs mr-auto">
              {{ new Date(h.at).toLocaleString('ar-EG') }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useOrdersStore } from '@/stores/orders'
import { statusLabel } from '@/data/statuses'

const orders = useOrdersStore()
const orderNumber = ref('')
const phone = ref('')
const order = ref(null)
const error = ref('')

function track() {
  error.value = ''
  order.value = null

  if (!orderNumber.value || !phone.value) {
    error.value = 'يرجى إدخال رقم الطلب ورقم الهاتف'
    return
  }

  const result = orders.track(orderNumber.value, phone.value)
  if (!result) {
    error.value = 'لم يتم العثور على الطلب. تأكد من رقم الطلب ورقم الهاتف.'
    return
  }
  order.value = result
}
</script>
