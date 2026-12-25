<template>
  <div class="min-h-screen flex bg-warm-ivory">
    <!-- Sidebar -->
    <aside class="w-56 bg-deep-rose text-white p-4 flex flex-col">
      <div class="flex items-center gap-2 mb-8">
        <span class="text-2xl">🌸</span>
        <div>
          <h1 class="text-lg font-bold text-white leading-none">نسمة</h1>
          <p class="text-[10px] text-white/70">{{ isAdmin ? 'لوحة المشرف' : 'لوحة المتجر' }}</p>
        </div>
      </div>

      <nav class="space-y-1 flex-1">
        <router-link
          :to="isAdmin ? '/admin' : '/store'"
          class="block px-3 py-2 rounded-lg text-sm hover:bg-white/10 transition"
          :class="{ 'bg-white/15 font-bold': $route.path === (isAdmin ? '/admin' : '/store') }"
        >
          📊 لوحة التحكم
        </router-link>

        <router-link
          :to="isAdmin ? '/admin/products' : '/store/products'"
          class="block px-3 py-2 rounded-lg text-sm hover:bg-white/10 transition"
        >
          🌸 المنتجات
        </router-link>

        <router-link
          :to="isAdmin ? '/admin/orders' : '/store/orders'"
          class="block px-3 py-2 rounded-lg text-sm hover:bg-white/10 transition"
        >
          📦 الطلبات
        </router-link>

        <router-link
          v-if="!isAdmin"
          to="/store/offers"
          class="block px-3 py-2 rounded-lg text-sm hover:bg-white/10 transition"
        >
          🎁 العروض
        </router-link>

        <router-link
          v-if="!isAdmin"
          to="/store/settings"
          class="block px-3 py-2 rounded-lg text-sm hover:bg-white/10 transition"
        >
          ⚙️ الإعدادات
        </router-link>

        <router-link
          v-if="isAdmin"
          to="/admin/cities"
          class="block px-3 py-2 rounded-lg text-sm hover:bg-white/10 transition"
        >
          🏙️ المدن
        </router-link>

        <router-link
          v-if="isAdmin"
          to="/admin/settings"
          class="block px-3 py-2 rounded-lg text-sm hover:bg-white/10 transition"
        >
          ⚙️ الإعدادات
        </router-link>
      </nav>

      <div class="border-t border-white/20 pt-3">
        <p class="text-xs text-white/70 mb-2">{{ auth.user?.name }}</p>
        <button
          @click="logout"
          class="w-full bg-white/10 hover:bg-white/20 text-sm py-2 rounded-lg transition"
        >
          🚪 تسجيل الخروج
        </button>
      </div>
    </aside>

    <!-- المحتوى -->
    <main class="flex-1 p-6 overflow-auto">
      <router-view />
    </main>

    <ToastContainer />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import ToastContainer from '@/components/common/ToastContainer.vue'

const auth = useAuthStore()
const router = useRouter()

const isAdmin = computed(() => auth.isAdmin)

function logout() {
  auth.logout()
  router.push(isAdmin.value ? '/admin/login' : '/store/login')
}
</script>
