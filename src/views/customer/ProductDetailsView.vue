<template>
  <div class="max-w-4xl mx-auto px-4 py-8">
    <router-link to="/products" class="text-rose-pink text-sm mb-4 inline-block">
      → العودة للمنتجات
    </router-link>

    <div v-if="!product" class="text-center py-12 text-muted">
      المنتج غير موجود
    </div>

    <div v-else class="bg-white rounded-2xl shadow p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
      <!-- الصورة -->
      <div class="bg-soft-pink rounded-xl flex items-center justify-center text-8xl h-64 md:h-full min-h-[280px]">
        {{ product.icon || '💐' }}
      </div>

      <!-- التفاصيل -->
      <div>
        <span class="text-xs text-muted">{{ categoryName }}</span>
        <h1 class="text-2xl font-bold text-deep-rose mt-1 mb-3">{{ product.name }}</h1>

        <div class="flex items-center gap-2 mb-4">
          <span class="text-yellow-500">★</span>
          <span class="font-semibold">{{ product.rating }}</span>
          <span class="text-muted text-sm">({{ product.reviewsCount }} تقييم)</span>
        </div>

        <p class="text-muted leading-relaxed mb-5">{{ product.description }}</p>

        <div class="flex items-center gap-3 mb-5">
          <span class="text-3xl font-bold text-rose-pink">{{ product.price }} ₪</span>
          <span v-if="product.oldPrice" class="text-muted line-through">{{ product.oldPrice }} ₪</span>
          <span v-if="!product.available" class="bg-red-100 text-red-600 text-xs px-2 py-1 rounded-full">
            غير متوفر
          </span>
          <span v-else class="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full">
            متوفر ({{ product.stock }})
          </span>
        </div>

        <!-- الكمية + الإضافة -->
        <div class="flex items-center gap-3 mb-6">
          <button
            @click="qty > 1 && qty--"
            class="w-10 h-10 rounded-lg bg-soft-pink text-deep-rose font-bold text-xl"
          >−</button>
          <span class="w-12 text-center font-bold text-lg">{{ qty }}</span>
          <button
            @click="qty++"
            class="w-10 h-10 rounded-lg bg-soft-pink text-deep-rose font-bold text-xl"
          >+</button>
        </div>

        <button
          @click="addToCart"
          :disabled="!product.available"
          class="btn-primary w-full disabled:opacity-40"
        >
          🛒 أضف إلى السلة
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useProductsStore } from '@/stores/products'
import { useCartStore } from '@/stores/cart'
import { useUIStore } from '@/stores/ui'

const route = useRoute()
const router = useRouter()
const productsStore = useProductsStore()
const cart = useCartStore()
const ui = useUIStore()

const qty = ref(1)
const product = computed(() => productsStore.getById(route.params.id))
const categoryName = computed(() =>
  product.value ? productsStore.categoryName(product.value.categoryId) : ''
)

function addToCart() {
  if (!product.value) return
  cart.add(product.value, qty.value)
  ui.success('تمت الإضافة إلى السلة ✓')
  router.push('/cart')
}
</script>
