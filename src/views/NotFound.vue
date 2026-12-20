<template>
  <div class="min-h-[75vh] flex items-center justify-center px-4 py-16">
    <div class="max-w-xl w-full text-center space-y-8">

      <!-- رسم توضيحي أمني مع تأثير بصري -->
      <div class="relative w-36 h-36 mx-auto flex items-center justify-center">
        <div class="absolute inset-0 rounded-full bg-saand-teal/10 dark:bg-saand-teal/20 animate-ping opacity-60"></div>
        <div class="relative w-32 h-32 rounded-3xl bg-white dark:bg-slate-900 border-2 border-saand-border dark:border-slate-800 shadow-xl flex items-center justify-center text-5xl">
          🛡️
          <span class="absolute -bottom-2 -end-2 text-2xl">⚠️</span>
        </div>
      </div>

      <!-- رقم الخطأ والعناوين -->
      <div class="space-y-3">
        <span class="px-3.5 py-1 rounded-full text-xs font-mono font-bold bg-red-50 dark:bg-red-950/40 text-saand-red border border-saand-red/30">
          خطأ 404 - مسار غير موجود
        </span>
        <h1 class="text-3xl sm:text-4xl font-black text-saand-dark dark:text-white leading-tight">
          عذراً، الصفحة التي تبحث عنها غير متوفرة!
        </h1>
        <p class="text-xs sm:text-sm text-saand-gray dark:text-slate-400 max-w-md mx-auto leading-relaxed">
          قد يكون الرابط الذي اتبعته غير صحيح، أو تم نقل المحتوى وتحديث مساره الأمني. لا تقلق، بياناتك وحسابك في أمان تام.
        </p>
      </div>

      <!-- أزرار الإجراء السريع -->
      <div class="flex flex-wrap items-center justify-center gap-3 pt-2">
        <router-link
          to="/"
          class="px-6 py-3 rounded-xl bg-saand-primary hover:bg-saand-dark dark:bg-saand-teal dark:hover:bg-[#12667d] text-white text-xs font-bold shadow-md hover:shadow-lg transition flex items-center gap-2"
        >
          <span>🏠</span>
          <span>العودة للصفحة الرئيسية</span>
        </router-link>

        <router-link
          to="/articles"
          class="px-6 py-3 rounded-xl bg-white dark:bg-slate-800 border border-saand-border dark:border-slate-700 text-saand-dark dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 text-xs font-bold transition flex items-center gap-2"
        >
          <span>📚</span>
          <span>تصفح مكتبة المقالات</span>
        </router-link>

        <router-link
          to="/link-checker"
          class="px-6 py-3 rounded-xl bg-sky-50 dark:bg-slate-800/80 border border-saand-teal/30 text-saand-teal text-xs font-bold transition flex items-center gap-2"
        >
          <span>🔍</span>
          <span>فاحص الروابط</span>
        </router-link>
      </div>

    </div>
  </div>
</template>
