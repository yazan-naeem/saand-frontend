<template>
  <div v-if="totalPages > 1" class="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-saand-border dark:border-slate-800 text-xs">

    <!-- ملخص عدد العناصر المعروضة -->
    <div class="text-saand-gray dark:text-slate-400 font-medium text-center sm:text-start">
      عرض <span class="font-bold text-saand-dark dark:text-white font-mono">{{ startIndex }}</span> إلى
      <span class="font-bold text-saand-dark dark:text-white font-mono">{{ endIndex }}</span> من أصل
      <span class="font-bold text-saand-teal font-mono">{{ totalItems }}</span> عنصر
    </div>

    <!-- أزرار أرقام الصفحات والتنقل -->
    <div class="flex items-center gap-1.5">
      <!-- زر السابق -->
      <button
        @click="goToPage(currentPage - 1)"
        :disabled="currentPage === 1"
        class="px-3 py-1.5 rounded-xl border border-saand-border dark:border-slate-700 bg-white dark:bg-slate-800 text-saand-dark dark:text-slate-200 font-bold hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition shadow-sm"
        title="الصفحة السابقة"
      >
        السابق
      </button>

      <!-- أرقام الصفحات -->
      <button
        v-for="page in visiblePages"
        :key="page"
        @click="goToPage(page)"
        :class="[
          'w-8 h-8 rounded-xl font-bold font-mono transition text-xs flex items-center justify-center',
          currentPage === page
            ? 'bg-saand-teal text-white shadow-sm ring-2 ring-saand-teal/30'
            : 'border border-saand-border dark:border-slate-700 bg-white dark:bg-slate-800 text-saand-dark dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700'
        ]"
      >
        {{ page }}
      </button>

      <!-- زر التالي -->
      <button
        @click="goToPage(currentPage + 1)"
        :disabled="currentPage === totalPages"
        class="px-3 py-1.5 rounded-xl border border-saand-border dark:border-slate-700 bg-white dark:bg-slate-800 text-saand-dark dark:text-slate-200 font-bold hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition shadow-sm"
        title="الصفحة التالية"
      >
        التالي
      </button>
    </div>

  </div>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  currentPage: { type: Number, default: 1 },
  totalItems: { type: Number, required: true },
  perPage: { type: Number, default: 10 }
});

const emit = defineEmits(['change-page']);

const totalPages = computed(() => Math.ceil(props.totalItems / props.perPage) || 1);

const startIndex = computed(() => {
  if (props.totalItems === 0) return 0;
  return (props.currentPage - 1) * props.perPage + 1;
});

const endIndex = computed(() => {
  return Math.min(props.currentPage * props.perPage, props.totalItems);
});

// إظهار الصفحات المجاورة
const visiblePages = computed(() => {
  const pages = [];
  const maxVisible = 5;
  let start = Math.max(1, props.currentPage - Math.floor(maxVisible / 2));
  let end = Math.min(totalPages.value, start + maxVisible - 1);

  if (end - start + 1 < maxVisible) {
    start = Math.max(1, end - maxVisible + 1);
  }

  for (let i = start; i <= end; i++) {
    pages.push(i);
  }
  return pages;
});

const goToPage = (page) => {
  if (page >= 1 && page <= totalPages.value && page !== props.currentPage) {
    emit('change-page', page);
  }
};
</script>
