<template>
  <header class="sticky top-0 z-50 bg-white shadow-sm">
    <div class="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
      <router-link to="/" class="flex items-center gap-2">
        <span class="text-3xl">🌸</span>
        <div>
          <h1 class="text-xl font-bold text-rose-pink leading-none">نسمة</h1>
          <p class="text-[10px] text-muted">متجر الورود</p>
        </div>
      </router-link>

      <nav class="hidden md:flex items-center gap-6 text-sm font-medium">
        <router-link to="/" class="text-rose-pink">الرئيسية</router-link>
        <router-link to="/products" class="hover:text-rose-pink">المنتجات</router-link>
        <router-link to="/offers" class="hover:text-rose-pink">العروض</router-link>
        <router-link to="/about" class="hover:text-rose-pink">من نحن</router-link>
      </nav>

      <router-link
        to="/cart"
        class="relative bg-rose-pink text-white p-2.5 rounded-xl active:scale-95 transition"
      >
        🛒
        <span
          v-if="cart.count > 0"
          class="absolute -top-2 -right-2 bg-deep-rose text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold"
        >
          {{ cart.count }}
        </span>
      </router-link>
    </div>
  </header>
</template>

<script setup>
import { useCartStore } from '@/stores/cart'
const cart = useCartStore()
</script>
