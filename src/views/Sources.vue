<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">

    <div class="text-start space-y-3">
      <div class="inline-flex items-center gap-2 px-3 py-1 bg-sky-50 dark:bg-slate-800 text-saand-teal rounded-full text-xs font-bold">
        <span>🌐</span>
        <span>مراجع عالمية معتمدة</span>
      </div>
      <h1 class="text-3xl sm:text-4xl font-black text-saand-dark dark:text-white">المصادر والأدوات الموثوقة</h1>
      <p class="text-xs sm:text-sm text-saand-gray dark:text-slate-400 max-w-2xl leading-relaxed">
        مجموعة مختارة من المنصات العالمية الرائدة التي تتيح لك فحص أمان أجهزتك، تتبع تسريبات البيانات، والتعلم المستمر.
      </p>
    </div>

    <!-- حالة التحميل -->
    <div v-if="isLoading" class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div v-for="n in 3" :key="n" class="bg-white dark:bg-slate-900 rounded-2xl border border-saand-border dark:border-slate-800 p-6 space-y-4 animate-pulse">
        <div class="h-6 w-28 bg-slate-200 dark:bg-slate-800 rounded-full"></div>
        <div class="h-5 w-40 bg-slate-300 dark:bg-slate-700 rounded"></div>
        <div class="h-3 w-full bg-slate-100 dark:bg-slate-800 rounded"></div>
        <div class="h-10 w-full bg-slate-200 dark:bg-slate-800 rounded-xl mt-6"></div>
      </div>
    </div>

    <!-- شبكة بطاقات المصادر المحملة من MySQL -->
    <div v-else-if="sources.length > 0" class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div
        v-for="source in sources"
        :key="source.id"
        class="bg-white dark:bg-slate-900 rounded-2xl border border-saand-border dark:border-slate-800 p-6 flex flex-col justify-between hover:shadow-md transition space-y-6"
      >
        <div class="space-y-3">
          <div class="flex items-center justify-between">
            <span class="px-3 py-1 bg-saand-bg dark:bg-slate-800 text-saand-primary dark:text-saand-teal border border-saand-border dark:border-slate-700 rounded-full text-xs font-bold">
              {{ source.category }}
            </span>
            <span class="text-xs text-saand-green font-bold">✓ جهة رسمية</span>
          </div>

          <h3 class="text-lg font-bold text-saand-dark dark:text-white">{{ source.name }}</h3>
          <p class="text-xs text-saand-gray dark:text-slate-400 leading-relaxed">{{ source.description }}</p>
        </div>

        <div class="pt-4 border-t border-saand-border dark:border-slate-800">
          <a
            :href="source.url"
            target="_blank"
            rel="noopener noreferrer"
            class="w-full py-2.5 px-4 bg-saand-bg dark:bg-slate-800 hover:bg-saand-teal hover:text-white dark:hover:bg-saand-teal text-saand-dark dark:text-slate-200 border border-saand-border dark:border-slate-700 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-2 transition"
          >
            <span>زيارة المنصة الرسمية</span>
            <span>↗</span>
          </a>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import api from '../services/api';

const sources = ref([]);
const isLoading = ref(true);

onMounted(async () => {
  isLoading.value = true;
  try {
    const response = await api.get('/sources');
    sources.value = response.data.data || [];
  } catch (error) {
    console.error('تعذر جلب المصادر من السيرفر:', error);
  } finally {
    isLoading.value = false;
  }
});
</script>
