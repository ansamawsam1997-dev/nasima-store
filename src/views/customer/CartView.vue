<template>
  <div class="max-w-4xl mx-auto px-4 py-8">
    <h1 class="text-3xl font-bold text-deep-rose text-center mb-8">سلة التسوق</h1>

    <div v-if="cart.isEmpty" class="text-center py-16">
      <div class="text-6xl mb-4">🛒</div>
      <p class="text-muted mb-6">السلة فارغة حالياً</p>
      <router-link to="/products" class="btn-primary">تصفح المنتجات</router-link>
    </div>

    <div v-else class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- المنتجات -->
      <div class="lg:col-span-2 space-y-3">
        <div
          v-for="item in cart.items"
          :key="item.productId"
          class="bg-white rounded-xl shadow p-4 flex items-center gap-4"
        >
          <div class="w-16 h-16 rounded-lg bg-soft-pink flex items-center justify-center text-3xl">
            {{ item.icon }}
          </div>
          <div class="flex-1">
            <h3 class="font-bold text-deep-rose">{{ item.name }}</h3>
            <p class="text-rose-pink font-bold">{{ item.price }} ₪</p>
          </div>
          <div class="flex items-center gap-2">
            <button
              @click="cart.updateQty(item.productId, item.qty - 1)"
              class="w-8 h-8 rounded-lg bg-soft-pink text-deep-rose font-bold"
            >−</button>
            <span class="w-8 text-center font-bold">{{ item.qty }}</span>
            <button
              @click="cart.updateQty(item.productId, item.qty + 1)"
              class="w-8 h-8 rounded-lg bg-soft-pink text-deep-rose font-bold"
            >+</button>
          </div>
          <button
            @click="cart.remove(item.productId)"
            class="text-red-500 text-sm hover:underline"
          >حذف</button>
        </div>

        <button
          @click="cart.clear()"
          class="text-sm text-muted hover:text-red-500"
        >إفراغ السلة</button>
      </div>

      <!-- الملخص -->
      <div class="bg-white rounded-xl shadow p-5 h-fit sticky top-24">
        <h3 class="font-bold text-lg text-deep-rose mb-4">ملخص الطلب</h3>

        <div class="space-y-2 mb-4">
          <div class="flex justify-between text-sm">
            <span class="text-muted">المجموع الفرعي</span>
            <span class="font-bold">{{ cart.subtotal }} ₪</span>
          </div>
          <div class="flex justify-between text-sm">
            <span class="text-muted">عدد المنتجات</span>
            <span class="font-bold">{{ cart.count }}</span>
          </div>
        </div>

        <div class="border-t pt-3 mb-4">
          <div class="flex justify-between">
            <span class="font-bold text-deep-rose">الإجمالي</span>
            <span class="font-bold text-rose-pink text-xl">{{ cart.subtotal }} ₪</span>
          </div>
          <p class="text-xs text-muted mt-1">رسوم التوصيل تُحسب عند إتمام الطلب</p>
        </div>

        <router-link to="/checkout" class="btn-primary w-full block">
          متابعة الطلب
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useCartStore } from '@/stores/cart'
const cart = useCartStore()
</script>
