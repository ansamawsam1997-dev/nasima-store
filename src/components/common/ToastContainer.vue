<template>
  <div class="fixed top-4 left-1/2 -translate-x-1/2 z-[9999] flex flex-col gap-2">
    <div
      v-for="t in ui.toasts"
      :key="t.id"
      class="px-5 py-3 rounded-xl shadow-lg font-medium text-white min-w-[240px] text-center"
      :style="{
        backgroundColor:
          t.type === 'success' ? '#16a34a' :
          t.type === 'error' ? '#dc2626' : '#B85C78'
      }"
    >
      {{ t.message }}
    </div>
  </div>
</template>

<script setup>
import { useUIStore } from '@/stores/ui'
const ui = useUIStore()
</script>
