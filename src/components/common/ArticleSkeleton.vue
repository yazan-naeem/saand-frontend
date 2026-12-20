<template>
  <div class="bg-white dark:bg-slate-900 rounded-2xl border border-saand-border dark:border-slate-800 overflow-hidden shadow-sm flex flex-col animate-pulse">

    <!-- هيكل مساحة الصورة والشارة العلوية -->
    <div class="relative h-48 w-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center">
      <!-- أيقونة صورة باهتة في الخلفية -->
      <svg class="w-10 h-10 text-slate-300 dark:text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
      <!-- شارة التصنيف الهيكلية -->
      <div class="absolute top-3 end-3 h-5 w-20 bg-slate-300 dark:bg-slate-700 rounded-full"></div>
    </div>

    <!-- هيكل نصوص وتفاصيل المقال -->
    <div class="p-5 flex-1 flex flex-col justify-between space-y-4">
      <div class="space-y-3">
        <!-- تاريخ النشر ووقت القراءة -->
        <div class="flex items-center gap-2">
          <div class="h-3 w-16 bg-slate-200 dark:bg-slate-800 rounded"></div>
          <div class="h-3 w-2 bg-slate-200 dark:bg-slate-800 rounded-full"></div>
          <div class="h-3 w-12 bg-slate-200 dark:bg-slate-800 rounded"></div>
        </div>

        <!-- عنوان المقال (سطران) -->
        <div class="space-y-1.5">
          <div class="h-4 w-11/12 bg-slate-300 dark:bg-slate-700 rounded"></div>
          <div class="h-4 w-3/4 bg-slate-300 dark:bg-slate-700 rounded"></div>
        </div>

        <!-- وصف المقال (سطران خفيفان) -->
        <div class="space-y-1 pt-1">
          <div class="h-2.5 w-full bg-slate-100 dark:bg-slate-800/60 rounded"></div>
          <div class="h-2.5 w-4/5 bg-slate-100 dark:bg-slate-800/60 rounded"></div>
        </div>
      </div>

      <!-- تذييل البطاقة الهيكلي -->
      <div class="pt-3 border-t border-saand-border dark:border-slate-800 flex items-center justify-between">
        <div class="h-3.5 w-20 bg-slate-200 dark:bg-slate-800 rounded"></div>
        <div class="h-2.5 w-16 bg-slate-100 dark:bg-slate-800 rounded"></div>
      </div>
    </div>

  </div>
</template>
