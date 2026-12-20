<template>
  <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">

    <!-- رأس الأداة التوعوية -->
    <div class="text-center max-w-2xl mx-auto space-y-3">
      <div class="inline-flex items-center gap-2 px-3 py-1 bg-sky-50 dark:bg-slate-800 text-saand-teal rounded-full text-xs font-bold">
        <span>🔍</span>
        <span>محلل الروابط التوعوي الأولي</span>
      </div>
      <h1 class="text-3xl sm:text-4xl font-black text-saand-dark dark:text-white">افحص مؤشرات أمان الرابط</h1>
      <p class="text-xs sm:text-sm text-saand-gray dark:text-slate-400 leading-relaxed">
        أدخل أي رابط إلكتروني تشك في مصداقيته لنحلل بنيته الهيكلية، التشفير، وأشهر أنماط التصيد المعروفة.
      </p>
    </div>

    <!-- صندوق الإدخال والتنفيذ المتوافق مع الوضع الليلي والنهاري -->
    <div class="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border border-saand-border dark:border-slate-800 shadow-sm space-y-5 transition-colors">
      <form @submit.prevent="handleAnalyze" class="space-y-4">
        <div>
          <label class="block text-xs font-bold text-saand-dark dark:text-slate-300 mb-2">
            عنوان الرابط المطلوب فحصه (URL):
          </label>
          <div class="relative">
            <!-- تم ضبط لون النص والخلفية هنا ليكون النص مرئياً بوضوح فائق -->
            <input
              v-model="inputUrl"
              type="text"
              dir="ltr"
              placeholder="https://example-banking-login.top/verify"
              class="w-full px-4 py-3.5 bg-slate-50 dark:bg-slate-800 text-saand-dark dark:text-white placeholder-slate-400 dark:placeholder-slate-500 rounded-xl border border-saand-border dark:border-slate-700 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-saand-teal focus:border-transparent transition"
            />
          </div>
        </div>

        <div class="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            @click="clearForm"
            :disabled="!inputUrl"
            class="px-5 py-2.5 text-xs font-bold text-saand-gray dark:text-slate-400 hover:text-saand-dark dark:hover:text-white disabled:opacity-40 transition"
          >
            مسح الحقل
          </button>

          <button
            type="submit"
            :disabled="!inputUrl || isScanning"
            class="px-7 py-3 bg-saand-teal hover:bg-[#12667d] text-white rounded-xl text-sm font-bold shadow transition disabled:opacity-50"
          >
            <span v-if="isScanning">جارِ التحليل الفني...</span>
            <span v-else>بدء الفحص التوعوي</span>
          </button>
        </div>
      </form>
    </div>

    <!-- بطاقة عرض النتائج عند الانتهاء -->
    <div v-if="scanResult" class="space-y-6">

      <!-- حالة النتيجة الأساسية -->
      <div
        :class="[
          'p-6 sm:p-8 rounded-3xl border shadow-sm space-y-4 transition-colors',
          resultTheme.containerClass
        ]"
      >
        <div class="flex items-center gap-3">
          <span class="text-2xl">{{ resultTheme.icon }}</span>
          <div>
            <h3 :class="['text-lg font-black', resultTheme.textClass]">
              {{ resultTheme.title }}
            </h3>
            <span class="text-xs text-saand-gray dark:text-slate-400 font-mono">{{ scanResult.hostname }}</span>
          </div>
        </div>

        <!-- قائمة المؤشرات المكتشفة -->
        <div class="pt-3 border-t border-saand-border/60 dark:border-slate-700/60">
          <h4 class="text-xs font-bold text-saand-dark dark:text-white mb-3">ملاحظات ومؤشرات الفحص:</h4>

          <div v-if="scanResult.indicators.length > 0" class="space-y-2">
            <div
              v-for="(ind, index) in scanResult.indicators"
              :key="index"
              class="p-3 bg-white/90 dark:bg-slate-800/90 rounded-xl text-xs flex items-start gap-2.5 border border-slate-200 dark:border-slate-700"
            >
              <span class="mt-0.5">{{ ind.type === 'danger' ? '⛔' : '⚠️' }}</span>
              <span class="leading-relaxed text-slate-800 dark:text-slate-200">{{ ind.text }}</span>
            </div>
          </div>

          <div v-else class="p-3.5 bg-white/90 dark:bg-slate-800/90 rounded-xl text-xs text-saand-green font-bold border border-emerald-200 dark:border-emerald-800">
            ✓ لم يتم رصد مؤشرات خطورة شكلية واضحة في صيغة ونطاق الرابط المدخل.
          </div>
        </div>
      </div>

      <!-- التنبيه الإلزامي القانوني والتوعوي -->
      <div class="p-4 bg-amber-50 dark:bg-amber-950/40 border-r-4 border-saand-orange rounded-xl text-xs text-amber-900 dark:text-amber-200 leading-relaxed font-medium">
        <strong class="font-bold block mb-1">⚠️ إشعار أمني بالغ الأهمية:</strong>
        "{{ scanResult.disclaimer }}"
      </div>

      <!-- إرشادات التصرف مع الرابط -->
      <div class="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-saand-border dark:border-slate-800 space-y-3 transition-colors">
        <h4 class="text-xs font-bold text-saand-dark dark:text-white">ماذا تفعل الآن؟</h4>
        <ul class="text-xs text-saand-gray dark:text-slate-400 space-y-2 list-disc list-inside leading-relaxed">
          <li>إذا كان الرابط يطلب تسجيل الدخول أو إدخال رمز التحقق، افتح الموقع الرسمي للجهة بشكل مستقل من المتصفح.</li>
          <li>لا تقم بتنزيل أي ملفات ينتهي اسمها بـ (.exe, .apk, .scr) من روابط غير موثوقة.</li>
          <li>يمكنك أيضاً التحقق من النطاق عبر المصادر الخارجية المعتمدة كـ Google Safe Browsing.</li>
        </ul>
      </div>

    </div>

  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { analyzeLink } from '../services/linkAnalyzer';

const inputUrl = ref('');
const isScanning = ref(false);
const scanResult = ref(null);

const handleAnalyze = () => {
  if (!inputUrl.value.trim()) return;

  isScanning.value = true;
  scanResult.value = null;

  setTimeout(() => {
    scanResult.value = analyzeLink(inputUrl.value);
    isScanning.value = false;
  }, 400);
};

const clearForm = () => {
  inputUrl.value = '';
  scanResult.value = null;
};

const resultTheme = computed(() => {
  if (!scanResult.value) return {};

  switch (scanResult.value.riskLevel) {
    case 'high':
      return {
        title: 'مؤشرات خطورة مرتفعة',
        icon: '🚨',
        containerClass: 'bg-red-50/70 dark:bg-red-950/30 border-saand-red',
        textClass: 'text-saand-red',
      };
    case 'warning':
      return {
        title: 'مؤشرات تحتاج إلى الانتباه والحذر',
        icon: '⚠️',
        containerClass: 'bg-amber-50/70 dark:bg-amber-950/30 border-saand-orange',
        textClass: 'text-saand-orange',
      };
    default:
      return {
        title: 'لم تظهر مؤشرات خطورة شكلية واضحة',
        icon: '🛡️',
        containerClass: 'bg-emerald-50/70 dark:bg-emerald-950/30 border-saand-green',
        textClass: 'text-saand-green',
      };
  }
});
</script>
