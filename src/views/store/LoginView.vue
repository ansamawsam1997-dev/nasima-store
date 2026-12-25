<template>
  <div class="min-h-screen bg-warm-ivory flex items-center justify-center px-4">
    <div class="bg-white rounded-2xl shadow p-8 w-full max-w-sm">
      <div class="text-center mb-6">
        <div class="text-5xl mb-2">🌸</div>
        <h1 class="text-2xl font-bold text-deep-rose">لوحة صاحب المتجر</h1>
        <p class="text-muted text-sm">سجّل الدخول للمتابعة</p>
      </div>

      <form @submit.prevent="handleLogin" class="space-y-4">
        <div>
          <label class="block text-sm mb-1 font-medium">اسم المستخدم</label>
          <input v-model="username" class="input-field" required />
        </div>
        <div>
          <label class="block text-sm mb-1 font-medium">كلمة المرور</label>
          <input v-model="password" type="password" class="input-field" required />
        </div>

        <div v-if="error" class="bg-red-50 text-red-600 text-sm rounded-lg p-3 text-center">
          {{ error }}
        </div>

        <button type="submit" class="btn-primary w-full" :disabled="loading">
          {{ loading ? 'جارٍ الدخول...' : 'دخول' }}
        </button>
      </form>

      <div class="mt-4 bg-soft-pink rounded-lg p-3 text-xs text-center text-muted">
        <p class="font-bold mb-1">بيانات تجريبية</p>
        <p>المستخدم: <strong>store</strong> | كلمة المرور: <strong>store123</strong></p>
      </div>
    </div>
    <ToastContainer />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import ToastContainer from '@/components/common/ToastContainer.vue'

const router = useRouter()
const auth = useAuthStore()
const username = ref('')
const password = ref('')
const error = ref('')
const loading = ref(false)

async function handleLogin() {
  error.value = ''
  loading.value = true
  try {
    await auth.login(username.value, password.value, 'store')
    router.push('/store')
  } catch (e) {
    error.value = e.response?.data?.message || 'بيانات الدخول غير صحيحة'
  } finally {
    loading.value = false
  }
}
</script>
