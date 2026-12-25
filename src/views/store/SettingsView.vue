<template>
  <div>
    <h1 class="text-2xl font-bold text-deep-rose mb-6">إعدادات المتجر</h1>

    <div class="bg-white rounded-xl shadow p-6 space-y-4 max-w-2xl">
      <div>
        <label class="block text-sm mb-1 font-medium">اسم المتجر</label>
        <input v-model="form.name" class="input-field" />
      </div>
      <div>
        <label class="block text-sm mb-1 font-medium">العنوان</label>
        <input v-model="form.address" class="input-field" />
      </div>
      <div>
        <label class="block text-sm mb-1 font-medium">الهاتف</label>
        <input v-model="form.phone" class="input-field" />
      </div>
      <div>
        <label class="block text-sm mb-1 font-medium">ساعات العمل</label>
        <input v-model="form.hours" class="input-field" />
      </div>
      <button class="btn-primary">حفظ التغييرات</button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { storeInfo } from '@/data/store'

const form = ref({ ...storeInfo })
</script>
