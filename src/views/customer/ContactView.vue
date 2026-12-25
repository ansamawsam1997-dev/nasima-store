<template>
  <div class="max-w-3xl mx-auto px-4 py-12">
    <div class="text-center mb-8">
      <h1 class="text-3xl font-bold text-deep-rose mb-2">اتصل بنا</h1>
      <p class="text-muted">نسعد بتواصلك معنا في أي وقت</p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
      <div class="bg-white rounded-xl shadow p-5 text-center">
        <div class="text-3xl mb-2">📞</div>
        <p class="text-sm text-muted mb-1">الهاتف</p>
        <p class="font-bold text-deep-rose">{{ store.phone }}</p>
      </div>
      <div class="bg-white rounded-xl shadow p-5 text-center">
        <div class="text-3xl mb-2">📱</div>
        <p class="text-sm text-muted mb-1">واتساب</p>
        <p class="font-bold text-deep-rose">{{ store.whatsapp }}</p>
      </div>
      <div class="bg-white rounded-xl shadow p-5 text-center">
        <div class="text-3xl mb-2">📍</div>
        <p class="text-sm text-muted mb-1">العنوان</p>
        <p class="font-bold text-deep-rose">{{ store.address }}</p>
      </div>
    </div>

    <div class="bg-soft-pink rounded-xl p-5 text-center">
      <p class="font-bold text-deep-rose mb-1">🕐 ساعات العمل</p>
      <p class="text-muted text-sm">{{ store.hours }}</p>
    </div>
  </div>
</template>

<script setup>
import { storeInfo as store } from '@/data/store'
</script>
