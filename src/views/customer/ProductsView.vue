<template>
  <div class="max-w-6xl mx-auto px-4 py-8">
    <h1 class="text-3xl font-bold text-deep-rose text-center mb-6">المنتجات</h1>

    <!-- البحث والفلاتر -->
    <div class="bg-white rounded-2xl shadow p-4 mb-6">
      <input
        v-model="store.filters.q"
        type="text"
        placeholder="ابحث عن منتج..."
        class="w-full px-4 py-3 rounded-xl border border-dusty-beige/50 focus:outline-none focus:ring-2 focus:ring-rose-pink/40 mb-4"
      />

      <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
        <select v-model="store.filters.categoryId" class="input-field text-sm">
          <option :value="null">كل التصنيفات</option>
          <option v-for="c in store.categories" :key="c.id" :value="c.id">{{ c.name }}</option>
        </select>

        <select v-model="store.filters.available" class="input-field text-sm">
          <option :value="null">الكل</option>
          <option :value="true">المتوفر فقط</option>
          <option :value="false">غير المتوفر</option>
        </select>

        <select v-model="store.filters.sort" class="input-field text-sm">
          <option value="newest">الأحدث</option>
          <option value="price-asc">السعر: الأقل أولاً</option>
          <option value="price-desc">السعر: الأعلى أولاً</option>
          <option value="popular">الأكثر طلباً</option>
        </select>

        <button @click="store.resetFilters()" class="btn-outline text-sm">إعادة تعيين</button>
      </div>
    </div>

    <!-- النتائج -->
    <p class="text-muted text-sm mb-4">عدد النتائج: {{ store.filtered.length }}</p>

    <div v-if="store.filtered.length === 0" class="text-center py-12 text-muted">
      لا توجد منتجات مطابقة للبحث
    </div>

    <div v-else class="grid grid-cols-2 md:grid-cols-4 gap-4">
      <ProductCard v-for="p in store.filtered" :key="p.id" :product="p" />
    </div>
  </div>
</template>

<script setup>
import ProductCard from '@/components/common/ProductCard.vue'
import { useProductsStore } from '@/stores/products'

const store = useProductsStore()
</script>
