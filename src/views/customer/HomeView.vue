<template>
  <div>
    <section class="bg-gradient-to-l from-soft-pink to-warm-ivory py-12 px-4 text-center">
      <h1 class="text-3xl font-bold text-deep-rose mb-3">
        أهلاً بك في <span class="text-rose-pink">نسمة</span> 🌸
      </h1>
      <p class="text-muted text-sm max-w-xl mx-auto mb-6">{{ store.description }}</p>
      <router-link to="/products" class="btn-primary">تصفح المنتجات</router-link>
    </section>

    <section class="max-w-6xl mx-auto px-4 py-10">
      <h2 class="text-2xl font-bold text-deep-rose text-center mb-6">تسوق حسب التصنيف</h2>
      <div class="grid grid-cols-2 md:grid-cols-5 gap-3">
        <div v-for="cat in productsStore.categories" :key="cat.id" class="card text-center cursor-pointer">
          <div class="text-4xl mb-2">{{ cat.icon }}</div>
          <h3 class="font-bold text-deep-rose text-sm">{{ cat.name }}</h3>
        </div>
      </div>
    </section>

    <section class="max-w-6xl mx-auto px-4 py-10">
      <h2 class="text-2xl font-bold text-deep-rose text-center mb-6">منتجات مميزة</h2>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
        <ProductCard v-for="p in productsStore.featured" :key="p.id" :product="p" />
      </div>
    </section>

    <section class="bg-soft-pink py-10 px-4 text-center">
      <h2 class="text-2xl font-bold text-deep-rose mb-3">عروض خاصة</h2>
      <p class="text-muted text-sm mb-5">وفّر أكثر مع عروض نسمة الحصرية</p>
      <router-link to="/products" class="btn-primary">اكتشف العروض</router-link>
    </section>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import ProductCard from '@/components/common/ProductCard.vue'
import { useProductsStore } from '@/stores/products'
import { storeInfo as store } from '@/data/store'

const productsStore = useProductsStore()

onMounted(() => {
  productsStore.fetchAll()
})
</script>
