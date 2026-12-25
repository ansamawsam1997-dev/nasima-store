<template>
  <div class="card flex flex-col">
    <div class="relative h-44 rounded-xl bg-soft-pink flex items-center justify-center text-6xl mb-4">
      <span>{{ product.icon || '💐' }}</span>

      <span
        v-if="discount"
        class="absolute top-3 right-3 bg-rose-pink text-white text-xs font-bold px-2.5 py-1 rounded-full"
      >
        -{{ discount }}%
      </span>

      <div
        v-if="!product.available"
        class="absolute inset-0 bg-black/40 rounded-xl flex items-center justify-center"
      >
        <span class="bg-white text-deep-rose px-3 py-1.5 rounded-lg font-bold text-sm">
          غير متوفر
        </span>
      </div>
    </div>

    <span class="text-xs text-muted mb-1">{{ categoryName }}</span>

    <h3 class="font-bold text-deep-rose mb-2 text-base leading-snug">
      {{ product.name }}
    </h3>

    <div class="flex items-center gap-1 mb-3 text-sm">
      <span class="text-yellow-500">★</span>
      <span class="font-semibold">{{ product.rating }}</span>
      <span class="text-muted">({{ product.reviewsCount }})</span>
    </div>

    <div class="mt-auto flex items-center justify-between gap-2">
      <div>
        <span class="text-lg font-bold text-rose-pink">{{ product.price }} ₪</span>
        <span
          v-if="product.oldPrice"
          class="text-xs text-muted line-through mr-1"
        >
          {{ product.oldPrice }} ₪
        </span>
      </div>

      <button
        class="bg-rose-pink text-white px-3 py-1.5 rounded-lg text-sm font-semibold active:scale-95 transition disabled:opacity-40"
        :disabled="!product.available"
        @click="addToCart"
      >
        إضافة
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useCartStore } from '@/stores/cart'
import { useUIStore } from '@/stores/ui'
import { useProductsStore } from '@/stores/products'

const props = defineProps({
  product: { type: Object, required: true },
})

const cart = useCartStore()
const ui = useUIStore()
const productsStore = useProductsStore()

const categoryName = computed(() =>
  productsStore.categoryName(props.product.categoryId)
)

const discount = computed(() => {
  if (!props.product.oldPrice) return 0
  return Math.round((1 - props.product.price / props.product.oldPrice) * 100)
})

function addToCart() {
  cart.add(props.product, 1)
  ui.success('تمت الإضافة إلى السلة ✓')
}
</script>
