<template>
  <div class="max-w-4xl mx-auto px-4 py-8">
    <h1 class="text-3xl font-bold text-deep-rose text-center mb-8">إتمام الطلب</h1>

    <div v-if="cart.isEmpty" class="text-center py-12">
      <p class="text-muted mb-4">السلة فارغة</p>
      <router-link to="/products" class="btn-primary">تصفح المنتجات</router-link>
    </div>

    <form v-else @submit.prevent="submitOrder" class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- النموذج -->
      <div class="lg:col-span-2 space-y-4">
        <div class="bg-white rounded-xl shadow p-5 space-y-4">
          <h3 class="font-bold text-lg text-deep-rose">بيانات التواصل</h3>
          <div>
            <label class="block text-sm mb-1 font-medium">الاسم الكامل *</label>
            <input v-model="form.customerName" required class="input-field" />
          </div>
          <div>
            <label class="block text-sm mb-1 font-medium">رقم الهاتف *</label>
            <input v-model="form.customerPhone" required class="input-field" placeholder="05xxxxxxxx" />
          </div>
        </div>

        <div class="bg-white rounded-xl shadow p-5 space-y-4">
          <h3 class="font-bold text-lg text-deep-rose">طريقة الاستلام</h3>
          <div class="flex gap-3">
            <label class="flex-1 cursor-pointer">
              <input type="radio" value="delivery" v-model="form.fulfillmentType" class="hidden" />
              <div :class="form.fulfillmentType === 'delivery' ? 'border-2 border-rose-pink bg-soft-pink' : 'border border-gray-200'" class="rounded-xl p-3 text-center transition">
                🚚 توصيل
              </div>
            </label>
            <label class="flex-1 cursor-pointer">
              <input type="radio" value="pickup" v-model="form.fulfillmentType" class="hidden" />
              <div :class="form.fulfillmentType === 'pickup' ? 'border-2 border-rose-pink bg-soft-pink' : 'border border-gray-200'" class="rounded-xl p-3 text-center transition">
                🏪 استلام من المتجر
              </div>
            </label>
          </div>

          <div v-if="form.fulfillmentType === 'delivery'" class="space-y-3">
            <div>
              <label class="block text-sm mb-1 font-medium">المدينة *</label>
              <select v-model="form.cityId" required class="input-field">
                <option :value="null">اختر المدينة</option>
                <option v-for="c in cities" :key="c.id" :value="c.id">
                  {{ c.name }} ({{ c.deliveryFee }} ₪)
                </option>
              </select>
            </div>
            <div>
              <label class="block text-sm mb-1 font-medium">العنوان التفصيلي *</label>
              <input v-model="form.address" required class="input-field" />
            </div>
          </div>

          <div v-else class="bg-soft-pink rounded-lg p-4 text-sm">
            <p class="font-bold mb-1">📍 استلام من: {{ store.address }}</p>
            <p class="text-muted">🕐 {{ store.hours }}</p>
          </div>
        </div>

        <div class="bg-white rounded-xl shadow p-5 space-y-4">
          <h3 class="font-bold text-lg text-deep-rose">طريقة الدفع</h3>
          <div class="flex gap-3">
            <label class="flex-1 cursor-pointer">
              <input type="radio" value="cash" v-model="form.paymentMethod" class="hidden" />
              <div :class="form.paymentMethod === 'cash' ? 'border-2 border-rose-pink bg-soft-pink' : 'border border-gray-200'" class="rounded-xl p-3 text-center transition">
                💵 عند الاستلام
              </div>
            </label>
            <label class="flex-1 cursor-pointer">
              <input type="radio" value="online" v-model="form.paymentMethod" class="hidden" />
              <div :class="form.paymentMethod === 'online' ? 'border-2 border-rose-pink bg-soft-pink' : 'border border-gray-200'" class="rounded-xl p-3 text-center transition">
                💳 إلكتروني
              </div>
            </label>
          </div>
        </div>

        <div class="bg-white rounded-xl shadow p-5 space-y-3">
          <h3 class="font-bold text-lg text-deep-rose">ملاحظات إضافية</h3>
          <textarea v-model="form.notes" rows="2" class="input-field" placeholder="ملاحظات للطلب..."></textarea>
          <input v-model="form.giftCardText" class="input-field" placeholder="نص بطاقة الإهداء (اختياري)" />
        </div>
      </div>

      <!-- الملخص -->
      <div class="bg-white rounded-xl shadow p-5 h-fit sticky top-24">
        <h3 class="font-bold text-lg text-deep-rose mb-4">ملخص الطلب</h3>
        <div class="space-y-2 text-sm mb-4">
          <div v-for="i in cart.items" :key="i.productId" class="flex justify-between">
            <span>{{ i.name }} × {{ i.qty }}</span>
            <span class="font-bold">{{ i.price * i.qty }} ₪</span>
          </div>
        </div>
        <div class="border-t pt-3 space-y-1 mb-4 text-sm">
          <div class="flex justify-between">
            <span class="text-muted">المجموع</span>
            <span>{{ cart.subtotal }} ₪</span>
          </div>
          <div v-if="form.fulfillmentType === 'delivery' && deliveryFee > 0" class="flex justify-between">
            <span class="text-muted">التوصيل</span>
            <span>{{ deliveryFee }} ₪</span>
          </div>
          <div class="flex justify-between font-bold text-lg pt-2 border-t">
            <span>الإجمالي</span>
            <span class="text-rose-pink">{{ total }} ₪</span>
          </div>
        </div>

        <button
          type="submit"
          class="btn-primary w-full"
          :disabled="!formValid"
        >
          تأكيد الطلب
        </button>
      </div>
    </form>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cart'
import { useOrdersStore } from '@/stores/orders'
import { cities } from '@/data/cities'
import { storeInfo as store } from '@/data/store'

const router = useRouter()
const cart = useCartStore()
const orders = useOrdersStore()

const form = ref({
  customerName: '',
  customerPhone: '',
  fulfillmentType: 'delivery',
  cityId: null,
  address: '',
  paymentMethod: 'cash',
  notes: '',
  giftCardText: '',
})

const deliveryFee = computed(() => {
  if (form.value.fulfillmentType !== 'delivery' || !form.value.cityId) return 0
  return cities.find(c => c.id === form.value.cityId)?.deliveryFee || 0
})

const total = computed(() => cart.subtotal + deliveryFee.value)

const formValid = computed(() => {
  return form.value.customerName.trim() && form.value.customerPhone.trim()
    && (form.value.fulfillmentType === 'pickup' || (form.value.cityId && form.value.address.trim()))
})

function submitOrder() {
  const order = orders.create({
    customerName: form.value.customerName.trim(),
    customerPhone: form.value.customerPhone.trim(),
    items: cart.items.map(i => ({ productId: i.productId, name: i.name, price: i.price, qty: i.qty })),
    subtotal: cart.subtotal,
    services: [],
    deliveryFee: deliveryFee.value,
    total: total.value,
    fulfillmentType: form.value.fulfillmentType,
    address: form.value.fulfillmentType === 'delivery' ? form.value.address.trim() : null,
    cityId: form.value.fulfillmentType === 'delivery' ? form.value.cityId : null,
    paymentMethod: form.value.paymentMethod,
    notes: form.value.notes,
    giftCardText: form.value.giftCardText,
  })
  cart.clear()
  router.push(`/order-confirm/${order.orderNumber}`)
}
</script>
