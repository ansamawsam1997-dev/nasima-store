<template>
  <div class="min-h-screen flex flex-col">
    <CustomerHeader />
    <main class="flex-1">
      <router-view />
    </main>
    <CustomerFooter />
    <ToastContainer />
  </div>
</template>

<script setup>
import CustomerHeader from './CustomerHeader.vue'
import CustomerFooter from './CustomerFooter.vue'
import ToastContainer from '@/components/common/ToastContainer.vue'
</script>
