<template>
  <div class="bg-white dark:bg-slate-900 rounded-2xl border border-saand-border dark:border-slate-800 p-5 sm:p-6 shadow-sm flex flex-col justify-between overflow-hidden w-full max-w-full">

    <!-- رأس بطاقة الرسم -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-saand-border/70 dark:border-slate-800">
      <div>
        <h3 class="text-sm sm:text-base font-bold text-saand-dark dark:text-white">{{ title }}</h3>
        <p class="text-[11px] text-saand-gray dark:text-slate-400 mt-0.5">{{ subtitle }}</p>
      </div>

      <!-- محدد الفترة الزمنية -->
      <div class="flex items-center gap-1 bg-saand-bg dark:bg-slate-800 p-1 rounded-xl border border-saand-border dark:border-slate-700 text-xs self-start sm:self-auto">
        <button
          v-for="period in ['أسبوعي', 'شهري', 'سنوي']"
          :key="period"
          @click="selectedPeriod = period"
          :class="[
            'px-2.5 py-1 rounded-lg font-bold transition text-[10px] sm:text-[11px]',
            selectedPeriod === period
              ? 'bg-saand-primary text-white shadow-sm'
              : 'text-saand-gray dark:text-slate-300 hover:text-saand-dark dark:hover:text-white'
          ]"
        >
          {{ period }}
        </button>
      </div>
    </div>

    <!-- مساحة الرسم البياني التفاعلي المحمية من التمدد العرضي -->
    <div class="py-4 flex-1 flex flex-col justify-end overflow-hidden w-full">
      <div class="relative h-48 sm:h-56 w-full flex items-end justify-between gap-1.5 sm:gap-3 px-1 pt-6 overflow-hidden">

        <!-- خطوط الشبكة الخلفية -->
        <div class="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-20 dark:opacity-10">
          <div class="border-b border-saand-dark dark:border-white w-full"></div>
          <div class="border-b border-saand-dark dark:border-white w-full"></div>
          <div class="border-b border-saand-dark dark:border-white w-full"></div>
          <div class="border-b border-saand-dark dark:border-white w-full"></div>
        </div>

        <!-- الأعمدة التفاعلية المتجاوبة تماماً -->
        <div
          v-for="(item, index) in chartData"
          :key="index"
          class="relative flex-1 flex flex-col items-center h-full justify-end group z-10 min-w-0"
        >
          <!-- Tooltip -->
          <div class="absolute -top-7 opacity-0 group-hover:opacity-100 transition-opacity bg-saand-dark text-white text-[9px] py-0.5 px-1.5 rounded-lg pointer-events-none whitespace-nowrap shadow-md z-20">
            {{ item.label }}: {{ item.value }}
          </div>

          <!-- العمود -->
          <div
            class="w-full max-w-[26px] sm:max-w-[32px] rounded-t-xl transition-all duration-500 group-hover:opacity-80"
            :class="barColor"
            :style="{ height: `${(item.value / maxValue) * 100}%` }"
          ></div>

          <span class="text-[9px] sm:text-[10px] text-saand-gray dark:text-slate-400 mt-2 font-medium truncate max-w-full">
            {{ item.label }}
          </span>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, computed } from 'vue';

const props = defineProps({
  title: { type: String, required: true },
  subtitle: { type: String, default: '' },
  barColor: { type: String, default: 'bg-gradient-to-t from-saand-primary to-saand-teal' },
  chartData: {
    type: Array,
    default: () => [
      { label: 'السبت', value: 35 },
      { label: 'الأحد', value: 65 },
      { label: 'الإثنين', value: 50 },
      { label: 'الثلاثاء', value: 85 },
      { label: 'الأربعاء', value: 70 },
      { label: 'الخميس', value: 95 },
      { label: 'الجمعة', value: 40 },
    ]
  }
});

const selectedPeriod = ref('أسبوعي');

const maxValue = computed(() => {
  return Math.max(...props.chartData.map(d => d.value), 100);
});
</script>
