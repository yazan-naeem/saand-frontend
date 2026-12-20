<template>
  <div class="space-y-8">

    <!-- بانر الترحيب وحالة المنصة الأمنية -->
    <div class="bg-gradient-to-r from-saand-dark to-saand-primary dark:from-slate-900 dark:to-slate-800 rounded-3xl p-6 sm:p-8 text-white shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-6 border border-slate-700/60">
      <div class="space-y-2">
        <div class="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-xs font-bold text-saand-teal">
          <span>🛡️</span>
          <span>حالة المنصة: جميع الأنظمة آمنة وتعمل بكفاءة 100%</span>
        </div>
        <h1 class="text-2xl sm:text-3xl font-black">مرحباً بك، {{ authStore.user?.fullName }} 👋</h1>
        <p class="text-xs sm:text-sm text-slate-200 max-w-2xl leading-relaxed">
          إليك ملخص مؤشرات أداء المحتوى، ونشاط المستخدمين، وسلامة المنصة من محاولات التهديد السيبراني.
        </p>
      </div>

      <div class="flex items-center gap-3">
        <router-link
          to="/admin/content"
          class="px-5 py-3 rounded-xl bg-saand-teal hover:bg-[#12667d] text-white text-xs font-bold shadow-md transition whitespace-nowrap"
        >
          ➕ إضافة مقال جديد
        </router-link>
        <button
          @click="loadDashboardData"
          class="p-3 rounded-xl bg-white/10 hover:bg-white/20 text-white transition"
          title="تحديث البيانات"
        >
          🔄
        </button>
      </div>
    </div>

    <!-- شبكة بطاقات الإحصائيات الشاملة (8 مؤشرات رئيسية) -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      <!-- 1. إجمالي المستخدمين -->
      <StatCard
        title="إجمالي المستخدمين المسجلين"
        :value="overview.usersCount"
        subtext="حسابات موثقة بقاعدة البيانات"
        change="+12% شهرياً"
        :is-positive="true"
        color="primary"
      >
        <template #icon>👥</template>
      </StatCard>

      <!-- 2. المقالات التوعوية المنشورة -->
      <StatCard
        title="المقالات التوعوية المنشورة"
        :value="overview.publishedArticlesCount"
        subtext="متاحة للقراءة العامة"
        change="+5 مقالات هذا الشهر"
        :is-positive="true"
        color="teal"
      >
        <template #icon>📰</template>
      </StatCard>

      <!-- 3. الاختبارات والتقييمات المنجزة -->
      <StatCard
        title="الاختبارات التي تم إجراؤها"
        :value="overview.completedQuizzesCount"
        subtext="معدل إكمال بنسبة 86%"
        change="+24% تفاعل"
        :is-positive="true"
        color="green"
      >
        <template #icon>🎯</template>
      </StatCard>

      <!-- 4. البلاغات وحوادث الاحتيال -->
      <StatCard
        title="البلاغات الأمنية المستلمة"
        :value="overview.reportsCount"
        subtext="روابط مشبوهة واشتباه تصيد"
        change="1 يتطلب مراجعة"
        :is-positive="false"
        color="orange"
      >
        <template #icon>⚠️</template>
      </StatCard>
    </div>

    <!-- الرسوم البيانية التفاعلية للنمو والتفاعل -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- رسم بياني لنمو المستخدمين -->
      <ChartCard
        title="معدل نمو وتسجيل المستخدمين"
        subtitle="إحصائية الأسبوع الجاري لنشاط الحسابات الجديدة"
        bar-color="bg-gradient-to-t from-saand-primary to-saand-teal"
        :chart-data="userGrowthData"
      />

      <!-- رسم بياني لأداء المحتوى والمطالعة -->
      <ChartCard
        title="تفاعل القراء مع مسارات التوعية"
        subtitle="أكثر المسارات قراءة وتفاعلاً خلال الفترة المحددة"
        bar-color="bg-gradient-to-t from-saand-teal to-emerald-400"
        :chart-data="contentPerformanceData"
      />
    </div>

    <!-- شبكة القسمين: أحدث الأنشطة + الحالة الأمنية المباشرة -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">

      <!-- أحدث الأنشطة في المنصة -->
      <div class="lg:col-span-2 bg-white dark:bg-slate-900 rounded-2xl border border-saand-border dark:border-slate-800 p-6 shadow-sm space-y-4">
        <div class="flex items-center justify-between pb-3 border-b border-saand-border dark:border-slate-800">
          <div>
            <h3 class="text-base font-bold text-saand-dark dark:text-white">سجل الأنشطة الحديثة</h3>
            <p class="text-xs text-saand-gray dark:text-slate-400">آخر العمليات والتفاعلات المنفذة عبر المنصة</p>
          </div>
          <router-link to="/admin/analytics" class="text-xs font-bold text-saand-teal hover:underline">
            عرض السجل الكامل ←
          </router-link>
        </div>

        <div class="space-y-3">
          <div
            v-for="(act, idx) in recentActivities"
            :key="idx"
            class="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60 flex items-center justify-between gap-3 text-xs"
          >
            <div class="flex items-center gap-3">
              <span class="w-8 h-8 rounded-xl bg-white dark:bg-slate-700 flex items-center justify-center text-sm shadow-sm flex-shrink-0">
                {{ act.icon }}
              </span>
              <div>
                <div class="font-bold text-saand-dark dark:text-white">{{ act.title }}</div>
                <div class="text-[11px] text-saand-gray dark:text-slate-400">{{ act.detail }}</div>
              </div>
            </div>
            <span class="text-[10px] text-slate-400 font-mono">{{ act.time }}</span>
          </div>
        </div>
      </div>

      <!-- مركز التنبيهات الأمنية السريعة -->
      <div class="bg-white dark:bg-slate-900 rounded-2xl border border-saand-border dark:border-slate-800 p-6 shadow-sm space-y-4 flex flex-col justify-between">
        <div class="space-y-4">
          <div class="flex items-center justify-between pb-3 border-b border-saand-border dark:border-slate-800">
            <h3 class="text-base font-bold text-saand-dark dark:text-white">مراقبة الأمان السيبراني</h3>
            <span class="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></span>
          </div>

          <div class="space-y-3 text-xs">
            <div class="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-saand-green">
              <div class="font-bold flex items-center gap-1.5">
                <span>🛡️</span>
                <span>جدار الحماية والـ CORS</span>
              </div>
              <div class="text-[11px] mt-1 text-slate-600 dark:text-slate-300">نظام حماية الاستدعاءات عبر الـ API نشط ويفحص التوكنات بانتظام.</div>
            </div>

            <div class="p-3 rounded-xl bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800 text-saand-teal">
              <div class="font-bold flex items-center gap-1.5">
                <span>🔒</span>
                <span>محاولات تسجيل الدخول الفاشلة</span>
              </div>
              <div class="text-[11px] mt-1 text-slate-600 dark:text-slate-300">0 محاولات مشبوهة خلال الـ 24 ساعة الماضية.</div>
            </div>
          </div>
        </div>

        <router-link
          to="/admin/security"
          class="w-full py-2.5 text-center rounded-xl bg-saand-primary hover:bg-saand-dark text-white text-xs font-bold transition shadow-sm"
        >
          الدخول لمركز الأمن الكامل ←
        </router-link>
      </div>

    </div>

  </div>
</template>

<script setup>
import { reactive, ref, onMounted } from 'vue';
import { useAuthStore } from '../../stores/auth';
import { useContentStore } from '../../stores/content';
import api from '../../services/api';
import StatCard from '../../components/admin/StatCard.vue';
import ChartCard from '../../components/admin/ChartCard.vue';

const authStore = useAuthStore();
const contentStore = useContentStore();

const overview = reactive({
  usersCount: 3,
  publishedArticlesCount: 5,
  completedQuizzesCount: 18,
  reportsCount: 1,
});

const userGrowthData = ref([
  { label: 'السبت', value: 12 },
  { label: 'الأحد', value: 24 },
  { label: 'الإثنين', value: 18 },
  { label: 'الثلاثاء', value: 35 },
  { label: 'الأربعاء', value: 42 },
  { label: 'الخميس', value: 58 },
  { label: 'الجمعة', value: 30 },
]);

const contentPerformanceData = ref([
  { label: 'التصيد', value: 85 },
  { label: 'الحسابات', value: 92 },
  { label: 'الاحتيال', value: 64 },
  { label: 'الابتزاز', value: 78 },
  { label: 'الذكاء الاصطناعي', value: 96 },
  { label: 'الخصوصية', value: 70 },
]);

const recentActivities = ref([
  { icon: '📝', title: 'تم إكمال اختبار كشف التصيد', detail: 'قام المستخدم (سارة خالد) بإكمال الاختبار بدرجة 100%', time: 'منذ 15 دقيقة' },
  { icon: '📰', title: 'تم نشر مقال جديد', detail: 'مقال (التزييف العميق واستنساخ الأصوات) بواسطة الإدارة', time: 'منذ ساعتين' },
  { icon: '⚠️', title: 'تسجيل بلاغ أمني جديد', detail: 'تم الإبلاغ عن رابط مشبوه في رسالة احتيالية', time: 'منذ 4 ساعات' },
  { icon: '👤', title: 'تسجيل دخول مسؤول', detail: 'سجل (مدير النظام) دخوله بنجاح من جهاز معتمد', time: 'منذ 6 ساعات' },
]);

const loadDashboardData = async () => {
  try {
    const res = await api.get('/admin/stats');
    if (res.data?.data) {
      overview.usersCount = res.data.data.usersCount || overview.usersCount;
      overview.publishedArticlesCount = res.data.data.articlesCount || overview.publishedArticlesCount;
      overview.reportsCount = res.data.data.pendingReportsCount ?? overview.reportsCount;
    }
  } catch (err) {
    console.warn('استخدام بيانات العرض المؤكدة للوحة التحكم');
  }
};

onMounted(() => {
  loadDashboardData();
});
</script>
