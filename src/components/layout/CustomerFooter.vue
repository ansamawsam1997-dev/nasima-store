<template>
  <footer class="bg-deep-rose text-white mt-12">
    <div class="max-w-6xl mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-3 gap-6">
      <div>
        <div class="flex items-center gap-2 mb-3">
          <span class="text-2xl">🌸</span>
          <h3 class="text-xl font-bold text-white">نسمة</h3>
        </div>
        <p class="text-white/80 text-sm leading-relaxed">{{ store.description }}</p>
      </div>

      <div>
        <h4 class="text-base font-bold mb-3">روابط سريعة</h4>
        <ul class="space-y-1.5 text-sm text-white/80">
          <li><router-link to="/" class="hover:text-dusty-beige">الرئيسية</router-link></li>
          <li><router-link to="/products" class="hover:text-dusty-beige">المنتجات</router-link></li>
          <li><router-link to="/cart" class="hover:text-dusty-beige">السلة</router-link></li>
        </ul>
      </div>

      <div>
        <h4 class="text-base font-bold mb-3">تواصل معنا</h4>
        <ul class="space-y-1.5 text-sm text-white/80">
          <li>📞 {{ store.phone }}</li>
          <li>📍 {{ store.address }}</li>
          <li>🕐 {{ store.hours }}</li>
        </ul>
      </div>
    </div>

    <div class="border-t border-white/20 py-3 text-center text-white/60 text-xs">
      © 2025 نسمة — جميع الحقوق محفوظة
    </div>
  </footer>
</template>

<script setup>
import { storeInfo as store } from '@/data/store'
</script>
