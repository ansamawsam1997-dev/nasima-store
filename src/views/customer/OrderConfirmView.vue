<template>
  <div class="max-w-2xl mx-auto px-4 py-12">
    <div v-if="!order" class="text-center py-12 text-muted">
      الطلب غير موجود
    </div>

    <div v-else class="text-center">
      <div class="text-6xl mb-4">🎉</div>
      <h1 class="text-3xl font-bold text-deep-rose mb-2">تم استلام طلبك!</h1>
      <p class="text-muted mb-6">شكراً لك، سنتواصل معك قريباً لتأكيد الطلب.</p>

      <div class="bg-white rounded-xl shadow p-6 mb-6 text-right">
        <div class="text-center mb-4">
          <p class="text-sm text-muted">رقم الطلب</p>
          <p class="text-2xl font-bold text-rose-pink">{{ order.orderNumber }}</p>
        </div>

        <div class="border-t pt-4 space-y-2 text-sm">
          <div class="flex justify-between">
            <span class="text-muted">الاسم:</span>
            <span class="font-medium">{{ order.customerName }}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-muted">الهاتف:</span>
            <span class="font-medium">{{ order.customerPhone }}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-muted">طريقة الاستلام:</span>
            <span class="font-medium">{{ order.fulfillmentType === 'delivery' ? 'توصيل' : 'استلام من المتجر' }}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-muted">طريقة الدفع:</span>
            <span class="font-medium">{{ order.paymentMethod === 'cash' ? 'عند الاستلام' : 'إلكتروني' }}</span>
          </div>
          <div class="flex justify-between font-bold text-base border-t pt-2 mt-2">
            <span>الإجمالي:</span>
            <span class="text-rose-pink">{{ order.total }} ₪</span>
          </div>
        </div>
      </div>

      <div class="bg-soft-pink rounded-xl p-4 mb-6 text-sm text-right">
        <p class="font-bold mb-1">💡 احفظ رقم الطلب</p>
        <p class="text-muted">يمكنك تتبع طلبك باستخدام رقم الطلب <strong>{{ order.orderNumber }}</strong> ورقم هاتفك من صفحة «تتبع الطلب».</p>
      </div>

      <div class="flex gap-3 justify-center">
        <router-link to="/track" class="btn-primary">تتبع الطلب</router-link>
        <router-link to="/" class="btn-outline">العودة للرئيسية</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useOrdersStore } from '@/stores/orders'

const route = useRoute()
const orders = useOrdersStore()

const order = computed(() =>
  orders.list.find(o => o.orderNumber === route.params.orderNumber)
)
</script>
