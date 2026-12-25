<template>
  <div class="max-w-6xl mx-auto px-4 py-8">
    <h1 class="text-3xl font-bold text-deep-rose text-center mb-2">العروض الخاصة</h1>
    <p class="text-muted text-center text-sm mb-8">وفّر أكثر مع عروض نسمة الحصرية</p>

    <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
      <ProductCard
        v-for="p in discounted"
        :key="p.id"
        :product="p"
      />
    </div>

    <div v-if="discounted.length === 0" class="text-center py-12 text-muted">
      لا توجد عروض حالياً
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import ProductCard from '@/components/common/ProductCard.vue'
import { useProductsStore } from '@/stores/products'

const store = useProductsStore()
const discounted = computed(() => store.list.filter(p => p.oldPrice && p.oldPrice > p.price))
</script>
