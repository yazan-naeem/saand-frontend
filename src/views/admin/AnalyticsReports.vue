<template>
  <div class="space-y-6">

    <!-- رأس لوحة التحليلات -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-saand-border dark:border-slate-800">
      <div>
        <h1 class="text-2xl font-black text-saand-dark dark:text-white">التحليلات والتقارير المتقدمة</h1>
        <p class="text-xs text-saand-gray dark:text-slate-400 mt-1">مؤشرات الأداء السيبراني الشاملة، تفاعل المستخدمين، ومعدلات الأمان في المنصة.</p>
      </div>

      <!-- محدد الفترة الزمنية وزر التحديث -->
      <div class="flex items-center gap-2">
        <div class="flex items-center bg-white dark:bg-slate-900 border border-saand-border dark:border-slate-800 p-1 rounded-xl text-xs">
          <button
            v-for="p in ['أسبوعي', 'شهري', 'سنوي']"
            :key="p"
            @click="selectedPeriod = p"
            :class="[
              'px-3 py-1.5 rounded-lg font-bold transition text-[11px]',
              selectedPeriod === p
                ? 'bg-saand-primary text-white shadow-sm'
                : 'text-saand-gray dark:text-slate-400 hover:text-saand-dark dark:hover:text-white'
            ]"
          >
            {{ p }}
          </button>
        </div>

        <button
          @click="loadAnalytics"
          class="p-2.5 rounded-xl border border-saand-border dark:border-slate-700 bg-white dark:bg-slate-800 text-saand-dark dark:text-slate-200 text-xs font-bold hover:bg-slate-50 transition"
        >
          🔄
        </button>
      </div>
    </div>

    <!-- بطاقات المؤشرات الأربعة الرئيسية -->
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
      <div class="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-saand-border dark:border-slate-800 shadow-sm">
        <div class="text-xs text-saand-gray dark:text-slate-400 font-bold">معدل حل البلاغات</div>
        <div class="text-3xl font-black text-saand-green mt-2">{{ data.resolutionRate }}%</div>
        <div class="text-[11px] text-saand-green mt-1">● سرعة إغلاق التهديدات</div>
      </div>

      <div class="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-saand-border dark:border-slate-800 shadow-sm">
        <div class="text-xs text-saand-gray dark:text-slate-400 font-bold">متوسط وعي المستخدمين</div>
        <div class="text-3xl font-black text-saand-primary dark:text-sky-400 mt-2">{{ data.avgScore }}%</div>
        <div class="text-[11px] text-saand-teal mt-1">بناءً على نتائج الاختبارات</div>
      </div>

      <div class="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-saand-border dark:border-slate-800 shadow-sm">
        <div class="text-xs text-saand-gray dark:text-slate-400 font-bold">إجمالي جلسات التقييم</div>
        <div class="text-3xl font-black text-saand-teal mt-2">{{ data.totalSubmissions }}</div>
        <div class="text-[11px] text-slate-400 mt-1">اختبارات مكتملة بنجاح</div>
      </div>

      <div class="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-saand-border dark:border-slate-800 shadow-sm">
        <div class="text-xs text-saand-gray dark:text-slate-400 font-bold">المحتوى التوعوي النشط</div>
        <div class="text-3xl font-black text-saand-dark dark:text-white mt-2">{{ data.totalArticles }}</div>
        <div class="text-[11px] text-saand-primary mt-1">مقالات تخصصية معتمدة</div>
      </div>
    </div>

    <!-- شبكة الرسوم التفاعلية: شعبية المسارات + أحدث المقالات قراءة -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">

      <!-- الرسم البياني لتوزيع مسارات التوعية -->
      <div class="bg-white dark:bg-slate-900 rounded-2xl border border-saand-border dark:border-slate-800 p-6 shadow-sm space-y-4">
        <h3 class="text-base font-bold text-saand-dark dark:text-white">توزيع المقالات والمحتوى حسب المسار الأمني</h3>
        <p class="text-xs text-saand-gray dark:text-slate-400">عدد المقالات المنشورة لكل تصنيف أمني في قاعدة البيانات:</p>

        <div class="space-y-3 pt-2">
          <div
            v-for="(cat, idx) in data.categoriesPopularity"
            :key="idx"
            class="space-y-1 text-xs"
          >
            <div class="flex items-center justify-between font-bold">
              <span class="text-saand-dark dark:text-white">{{ cat.name }}</span>
              <span class="text-saand-teal font-mono">{{ cat.count }} مقالات</span>
            </div>
            <div class="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2.5 overflow-hidden">
              <div
                class="bg-gradient-to-r from-saand-teal to-saand-primary h-2.5 rounded-full"
                :style="{ width: `${Math.min((cat.count / 3) * 100, 100)}%` }"
              ></div>
            </div>
          </div>
        </div>
      </div>

      <!-- جدول المقالات الأكثر تداولاً -->
      <div class="bg-white dark:bg-slate-900 rounded-2xl border border-saand-border dark:border-slate-800 p-6 shadow-sm space-y-4">
        <h3 class="text-base font-bold text-saand-dark dark:text-white">أبرز المقالات التوعوية المعتمدة</h3>
        <p class="text-xs text-saand-gray dark:text-slate-400">المحتوى الأحدث المنشور لتعزيز الوعي الرقمي للمستخدمين:</p>

        <div class="space-y-2.5 pt-1">
          <div
            v-for="art in data.topArticles"
            :key="art.id"
            class="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700 flex items-center justify-between gap-3 text-xs"
          >
            <div class="space-y-0.5">
              <div class="font-bold text-saand-dark dark:text-white truncate max-w-xs">{{ art.title }}</div>
              <div class="text-[11px] text-saand-teal">{{ art.category }}</div>
            </div>
            <span class="text-[10px] text-saand-gray dark:text-slate-400 font-mono whitespace-nowrap">⏱️ {{ art.readTime }}</span>
          </div>
        </div>
      </div>

    </div>

  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue';
import api from '../../services/api';

const selectedPeriod = ref('شهري');

const data = reactive({
  totalUsers: 0,
  totalArticles: 0,
  totalQuizzes: 0,
  totalSubmissions: 0,
  resolutionRate: 100,
  avgScore: 0,
  categoriesPopularity: [],
  topArticles: []
});

const loadAnalytics = async () => {
  try {
    const res = await api.get('/admin/analytics/advanced');
    if (res.data?.data) {
      Object.assign(data, res.data.data);
    }
  } catch (err) {
    console.error('فشل جلب التحليلات المتقدمة');
  }
};

onMounted(() => {
  loadAnalytics();
});
</script>
