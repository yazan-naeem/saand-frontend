<template>
  <div class="space-y-16 pb-20">

    <!-- 1. Hero Section -->
    <section class="relative bg-gradient-to-b from-white to-saand-bg dark:from-slate-900 dark:to-slate-950 pt-12 pb-20 border-b border-saand-border dark:border-slate-800 transition-colors duration-200 overflow-hidden">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          <div class="lg:col-span-7 space-y-6 text-right">
            <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-50 dark:bg-slate-800 border border-saand-teal/30 text-saand-teal text-xs font-bold">
              <span>🛡️</span>
              <span>بوابتك للأمان والوعي الرقمي المستدام</span>
            </div>

            <h1 class="text-4xl sm:text-5xl lg:text-6xl font-black text-saand-dark dark:text-white leading-tight">
              احمِ هويتك الرقمية <br />
              <span class="text-saand-primary dark:text-saand-teal">بمعرفة موثوقة وخطوات عملية</span>
            </h1>

            <p class="text-base sm:text-lg text-saand-gray dark:text-slate-300 leading-relaxed max-w-2xl">
              سند منصة عربية متخصصة تمنحك الأدوات والمعرفة لمواجهة التصيد الإلكتروني، وتأمين حساباتك، وحماية أطفالك من المخاطر السيبرانية الحديثة.
            </p>

            <div class="flex flex-wrap items-center gap-4 pt-2">
              <router-link
                to="/articles"
                class="px-6 py-3.5 rounded-xl bg-saand-primary hover:bg-saand-dark text-white font-bold text-sm shadow-md hover:shadow-lg transition-all"
              >
                استكشف مكتبة التوعية
              </router-link>

              <router-link
                to="/link-checker"
                class="px-6 py-3.5 rounded-xl bg-white dark:bg-slate-800 border-2 border-saand-teal text-saand-teal dark:text-white hover:bg-saand-teal font-bold text-sm transition-all"
              >
                فحص رابط مشبوه 🔍
              </router-link>
            </div>

            <!-- إحصائيات سريعة -->
            <div class="grid grid-cols-3 gap-6 pt-6 border-t border-saand-border/80 dark:border-slate-800">
              <div>
                <div class="text-2xl font-black text-saand-dark dark:text-white">+10</div>
                <div class="text-xs text-saand-gray dark:text-slate-400">تصنيفات أمنية شاملة</div>
              </div>
              <div>
                <div class="text-2xl font-black text-saand-dark dark:text-white">100%</div>
                <div class="text-xs text-saand-gray dark:text-slate-400">محتوى عربي مجاني</div>
              </div>
              <div>
                <div class="text-2xl font-black text-saand-dark dark:text-white">دليل فوري</div>
                <div class="text-xs text-saand-gray dark:text-slate-400">للاستجابة للحوادث</div>
              </div>
            </div>
          </div>

          <!-- الرسم التوضيحي -->
          <div class="lg:col-span-5 flex justify-center">
            <div class="relative w-full max-w-md bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-xl border border-saand-border dark:border-slate-800">
              <div class="space-y-4">
                <div class="flex items-center justify-between pb-3 border-b border-saand-border dark:border-slate-800">
                  <span class="text-xs font-bold text-saand-dark dark:text-white">درع الحماية السيبرانية</span>
                  <span class="flex h-2.5 w-2.5 relative">
                    <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span class="relative inline-flex rounded-full h-2.5 w-2.5 bg-saand-green"></span>
                  </span>
                </div>
                <div class="p-4 bg-saand-bg dark:bg-slate-800/80 rounded-2xl border border-saand-border/60 dark:border-slate-700">
                  <div class="text-xs font-bold text-saand-teal mb-1">نصيحة أمنية سريعة</div>
                  <p class="text-xs text-saand-dark dark:text-slate-200 font-medium leading-relaxed">
                    فعّل ميزة التحقق بخطوتين (2FA) دائماً؛ فهي تمنع 99% من محاولات الاختراق المؤتمتة.
                  </p>
                </div>
                <div class="grid grid-cols-2 gap-3">
                  <div class="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl text-center border border-slate-100 dark:border-slate-700">
                    <span class="text-xl">🔒</span>
                    <div class="text-[11px] font-bold text-saand-dark dark:text-white mt-1">تشفير وحماية</div>
                  </div>
                  <div class="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl text-center border border-slate-100 dark:border-slate-700">
                    <span class="text-xl">👁️</span>
                    <div class="text-[11px] font-bold text-saand-dark dark:text-white mt-1">كشف التتبع</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>

    <!-- 2. قسم النصيحة اليومية -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="bg-gradient-to-r from-saand-primary to-saand-dark dark:from-slate-800 dark:to-slate-900 rounded-2xl p-6 sm:p-8 text-white shadow-lg border border-transparent dark:border-slate-700 relative overflow-hidden">
        <div class="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div class="space-y-2">
            <div class="inline-flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full text-xs font-bold">
              <span>💡</span>
              <span>نصيحة اليوم الرقمية</span>
            </div>
            <h3 class="text-xl font-bold">{{ contentStore.activeTip?.title }}</h3>
            <p class="text-sm text-slate-200 max-w-3xl leading-relaxed">
              {{ contentStore.activeTip?.content }}
            </p>
          </div>
          <router-link
            to="/articles"
            class="whitespace-nowrap px-4 py-2.5 bg-white text-saand-primary hover:bg-slate-100 rounded-xl text-xs font-bold transition shadow"
          >
            المزيد من الإرشادات
          </router-link>
        </div>
      </div>
    </section>

    <!-- 3. قسم تصنيفات المحتوى التوعوي -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center max-w-2xl mx-auto mb-10">
        <h2 class="text-2xl sm:text-3xl font-black text-saand-dark dark:text-white">مسارات التوعية الشاملة</h2>
        <p class="text-xs sm:text-sm text-saand-gray dark:text-slate-400 mt-2">اختر المسار الذي ترغب في تعزيز أمانك فيه وتصفح شروحاته</p>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <router-link
          v-for="cat in contentStore.categories"
          :key="cat.id"
          :to="{ path: '/articles', query: { category: cat.id } }"
          class="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-saand-border dark:border-slate-800 hover:border-saand-teal dark:hover:border-saand-teal hover:shadow-md transition-all group"
        >
          <div class="w-12 h-12 rounded-xl bg-sky-50 dark:bg-slate-800 text-saand-teal flex items-center justify-center text-xl font-bold mb-4 group-hover:bg-saand-teal group-hover:text-white transition-colors">
            🛡️
          </div>
          <h3 class="text-base font-bold text-saand-dark dark:text-white group-hover:text-saand-primary dark:group-hover:text-saand-teal transition-colors">
            {{ cat.name }}
          </h3>
          <p class="text-xs text-saand-gray dark:text-slate-400 mt-2 leading-relaxed">
            {{ cat.description }}
          </p>
        </router-link>
      </div>
    </section>

    <!-- 4. قسم أحدث المقالات -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between mb-8">
        <div>
          <h2 class="text-2xl sm:text-3xl font-black text-saand-dark dark:text-white">أحدث مقالات وإرشادات سند</h2>
          <p class="text-xs sm:text-sm text-saand-gray dark:text-slate-400 mt-1">محتوى محدث لمواكبة أحدث أساليب الاحتيال والحماية</p>
        </div>
        <router-link
          to="/articles"
          class="text-xs sm:text-sm font-bold text-saand-primary dark:text-saand-teal hover:underline inline-flex items-center gap-1"
        >
          عرض كافة المقالات ←
        </router-link>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <ArticleCard
          v-for="article in latestArticles"
          :key="article.id"
          :article="article"
        />
      </div>
    </section>

    <!-- 5. قسم تعريفي بأداة فحص الروابط -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="bg-white dark:bg-slate-900 rounded-3xl border border-saand-border dark:border-slate-800 p-8 lg:p-12 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div class="lg:col-span-8 space-y-4">
          <span class="text-xs font-bold text-saand-teal uppercase tracking-wider">خدمة تفاعلية سريعة</span>
          <h3 class="text-2xl sm:text-3xl font-black text-saand-dark dark:text-white">
            وصلتك رسالة تتضمن رابطاً مريباً؟ لا تنقر عليه قبل فحصه
          </h3>
          <p class="text-sm text-saand-gray dark:text-slate-300 leading-relaxed">
            تتيح لك أداة «سند» تحليل مؤشرات الخطورة الشكلية في الروابط مثل عدم وجود شهادة الأمان، أو العناوين الرقمية المشبوهة، وتقدم لك إرشادات مخصصة.
          </p>
        </div>
        <div class="lg:col-span-4 flex lg:justify-end">
          <router-link
            to="/link-checker"
            class="w-full sm:w-auto text-center px-8 py-4 bg-saand-teal hover:bg-[#12667d] text-white font-bold rounded-xl shadow-md transition"
          >
            تجربة فاحص الروابط الآن
          </router-link>
        </div>
      </div>
    </section>

  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useContentStore } from '../stores/content';
import ArticleCard from '../components/common/ArticleCard.vue';

const contentStore = useContentStore();

const latestArticles = computed(() => {
  return contentStore.articles.slice(0, 3);
});
</script>
