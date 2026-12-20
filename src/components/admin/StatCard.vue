<template>
  <div class="bg-white dark:bg-slate-900 rounded-2xl border border-saand-border dark:border-slate-800 p-5 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between">
    <div class="flex items-start justify-between">
      <div class="space-y-1">
        <span class="text-xs font-bold text-saand-gray dark:text-slate-400">{{ title }}</span>
        <div class="text-2xl sm:text-3xl font-black text-saand-dark dark:text-white tracking-tight">
          {{ value }}
        </div>
      </div>
      <div
        :class="[
          'w-12 h-12 rounded-2xl flex items-center justify-center text-xl shadow-sm flex-shrink-0',
          badgeColors[color]
        ]"
      >
        <slot name="icon">📊</slot>
      </div>
    </div>

    <!-- التغير الإحصائي والوصف الإضافي -->
    <div class="mt-4 pt-3 border-t border-saand-border/70 dark:border-slate-800/80 flex items-center justify-between text-[11px]">
      <span v-if="change" class="flex items-center gap-1 font-bold" :class="isPositive ? 'text-saand-green' : 'text-saand-red'">
        <span>{{ isPositive ? '▲' : '▼' }}</span>
        <span>{{ change }}</span>
      </span>
      <span class="text-saand-gray dark:text-slate-400 font-medium">{{ subtext }}</span>
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: { type: String, required: true },
  value: { type: [String, Number], default: '0' },
  subtext: { type: String, default: '' },
  change: { type: String, default: '' },
  isPositive: { type: Boolean, default: true },
  color: { type: String, default: 'primary' } // primary, teal, green, orange, red
});

const badgeColors = {
  primary: 'bg-sky-50 dark:bg-slate-800 text-saand-primary dark:text-sky-400',
  teal: 'bg-teal-50 dark:bg-slate-800 text-saand-teal dark:text-teal-400',
  green: 'bg-emerald-50 dark:bg-slate-800 text-saand-green dark:text-emerald-400',
  orange: 'bg-amber-50 dark:bg-slate-800 text-saand-orange dark:text-amber-400',
  red: 'bg-red-50 dark:bg-slate-800 text-saand-red dark:text-red-400',
};
</script>
