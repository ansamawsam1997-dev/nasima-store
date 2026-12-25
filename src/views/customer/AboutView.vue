<template>
  <div class="max-w-3xl mx-auto px-4 py-12">
    <div class="text-center mb-8">
      <div class="text-6xl mb-3">🌸</div>
      <h1 class="text-3xl font-bold text-deep-rose mb-2">عن نسمة</h1>
      <p class="text-muted">متجرك الموثوق للورود والهدايا</p>
    </div>

    <div class="bg-white rounded-xl shadow p-6 space-y-4">
      <p class="text-text-main leading-relaxed">
        {{ store.description }}
      </p>
      <p class="text-text-main leading-relaxed">
        نقدم في «نسمة» تشكيلة واسعة من باقات الورد الطبيعي والصناعي، وبوكسات الهدايا الفاخرة،
        والتنسيقات الخاصة لكل مناسبة. نحرص على اختيار أجود الأزهار وتنسيقها بعناية فائقة
        لتصل إليك بأبهى صورة.
      </p>
      <p class="text-text-main leading-relaxed">
        نوفر خدمة التوصيل السريع داخل المدن المغطاة، وخيار الاستلام من المتجر، مع إمكانية
        إضافة بطاقة إهداء مخصصة لكل طلب.
      </p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
      <div class="bg-soft-pink rounded-xl p-5 text-center">
        <div class="text-4xl mb-2">💐</div>
        <h3 class="font-bold text-deep-rose mb-1">جودة عالية</h3>
        <p class="text-muted text-sm">أجود الأزهار</p>
      </div>
      <div class="bg-soft-pink rounded-xl p-5 text-center">
        <div class="text-4xl mb-2">🚚</div>
        <h3 class="font-bold text-deep-rose mb-1">توصيل سريع</h3>
        <p class="text-muted text-sm">لكل المدن المغطاة</p>
      </div>
      <div class="bg-soft-pink rounded-xl p-5 text-center">
        <div class="text-4xl mb-2">🎁</div>
        <h3 class="font-bold text-deep-rose mb-1">تنسيق خاص</h3>
        <p class="text-muted text-sm">حسب طلبك</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { storeInfo as store } from '@/data/store'
</script>
