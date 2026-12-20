<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">

    <!-- رأس الصفحة -->
    <div class="text-center max-w-2xl mx-auto space-y-3">
      <div class="inline-flex items-center gap-2 px-3 py-1 bg-sky-50 dark:bg-slate-800 text-saand-teal rounded-full text-xs font-bold">
        <span>🎯</span>
        <span>قياس المعرفة الرقمية</span>
      </div>
      <h1 class="text-3xl sm:text-4xl font-black text-saand-dark dark:text-white">اختبارات الوعي السيبراني</h1>
      <p class="text-xs sm:text-sm text-saand-gray dark:text-slate-400 leading-relaxed">
        قيّم مستوى مهاراتك الأمنية في مواقف واقعية، وتعرف على نقاط القوة ومجالات التحسين لحماية بياناتك.
      </p>
    </div>

    <!-- 1. شاشة الهيكل العظمي (Skeleton Loading) أثناء جلب البيانات -->
    <div v-if="isLoading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div v-for="n in 3" :key="n" class="bg-white dark:bg-slate-900 rounded-2xl border border-saand-border dark:border-slate-800 p-6 space-y-4 animate-pulse">
        <div class="flex justify-between items-center">
          <div class="h-5 w-24 bg-slate-200 dark:bg-slate-800 rounded-full"></div>
          <div class="h-4 w-16 bg-slate-200 dark:bg-slate-800 rounded"></div>
        </div>
        <div class="h-6 w-3/4 bg-slate-300 dark:bg-slate-700 rounded"></div>
        <div class="space-y-2">
          <div class="h-3 w-full bg-slate-100 dark:bg-slate-800 rounded"></div>
          <div class="h-3 w-5/6 bg-slate-100 dark:bg-slate-800 rounded"></div>
        </div>
        <div class="h-10 w-full bg-slate-200 dark:bg-slate-800 rounded-xl mt-4"></div>
      </div>
    </div>

    <!-- 2. حالة حدوث خطأ في الاتصال بالسيرفر -->
    <div v-else-if="errorMessage" class="bg-white dark:bg-slate-900 rounded-2xl border border-red-200 dark:border-red-900/50 p-8 text-center space-y-4">
      <div class="text-3xl">⚠️</div>
      <h3 class="text-base font-bold text-saand-red">{{ errorMessage }}</h3>
      <p class="text-xs text-saand-gray dark:text-slate-400">تأكد من تشغيل سيرفر الـ Backend عبر الأمر (php artisan serve).</p>
      <button
        @click="loadQuizzes"
        class="px-5 py-2.5 bg-saand-primary dark:bg-saand-teal text-white rounded-xl text-xs font-bold transition shadow"
      >
        إعادة المحاولة 🔄
      </button>
    </div>

    <!-- 3. شبكة بطاقات الاختبارات المحملة من MySQL -->
    <div v-else-if="quizzes.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div
        v-for="quiz in quizzes"
        :key="quiz.id"
        class="bg-white dark:bg-slate-900 rounded-2xl border border-saand-border dark:border-slate-800 p-6 flex flex-col justify-between hover:shadow-lg hover:border-saand-teal dark:hover:border-saand-teal transition-all duration-300 group"
      >
        <div class="space-y-4">
          <div class="flex items-center justify-between">
            <span
              :class="[
                'px-3 py-1 rounded-full text-xs font-bold',
                quiz.difficulty === 'سهل' ? 'bg-emerald-50 dark:bg-emerald-950/40 text-saand-green border border-emerald-200 dark:border-emerald-800' :
                quiz.difficulty === 'متوسط' ? 'bg-amber-50 dark:bg-amber-950/40 text-saand-orange border border-amber-200 dark:border-amber-800' :
                'bg-red-50 dark:bg-red-950/40 text-saand-red border border-red-200 dark:border-red-800'
              ]"
            >
              مستوى الصعوبة: {{ quiz.difficulty }}
            </span>
            <span class="text-xs text-saand-gray dark:text-slate-400">⏱️ {{ quiz.timeEstimate || '4 دقائق' }}</span>
          </div>

          <h3 class="text-lg font-black text-saand-dark dark:text-white group-hover:text-saand-primary dark:group-hover:text-saand-teal transition-colors">
            {{ quiz.title }}
          </h3>

          <p class="text-xs text-saand-gray dark:text-slate-400 leading-relaxed">
            {{ quiz.description }}
          </p>

          <div class="text-xs font-semibold text-saand-dark dark:text-slate-200 flex items-center gap-2">
            <span>📝 عدد الأسئلة:</span>
            <span class="text-saand-teal font-bold">{{ quiz.questionsCount || 3 }} أسئلة</span>
          </div>
        </div>

        <div class="pt-6 mt-6 border-t border-saand-border dark:border-slate-800">
          <router-link
            :to="`/quizzes/${quiz.id}`"
            class="w-full py-3 bg-saand-primary hover:bg-saand-dark dark:bg-saand-teal dark:hover:bg-[#12667d] text-white text-xs font-bold rounded-xl shadow-sm inline-flex items-center justify-center gap-2 transition"
          >
            <span>بدء الاختبار التفاعلي</span>
            <span>←</span>
          </router-link>
        </div>
      </div>
    </div>

    <!-- 4. حالة خلو الاختبارات من قاعدة البيانات مع زر زرع فوري -->
    <div v-else class="bg-white dark:bg-slate-900 rounded-2xl border border-saand-border dark:border-slate-800 p-12 text-center space-y-4">
      <div class="text-4xl">📝</div>
      <h3 class="text-base font-bold text-saand-dark dark:text-white">جدول الاختبارات لا يزال فارغاً في قاعدة البيانات</h3>
      <p class="text-xs text-saand-gray dark:text-slate-400 max-w-md mx-auto">
        اضغط على الزر أدناه لزرع الاختبار والأسئلة مباشرة داخل قاعدة البيانات دون الحاجة لأي أوامر:
      </p>
      <div class="pt-2">
        <a
          href="http://127.0.0.1:8000/api/seed-quiz"
          target="_blank"
          @click="handleSeeded"
          class="inline-block px-5 py-2.5 bg-saand-teal hover:bg-[#12667d] text-white rounded-xl text-xs font-bold shadow transition"
        >
          زرع الاختبار والأسئلة الآن ⚡
        </a>
      </div>
    </div>

    <!-- رسالة تحفيزية للشارات -->
    <div class="bg-white dark:bg-slate-900 rounded-2xl border border-saand-border dark:border-slate-800 p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
      <div class="flex items-center gap-4">
        <div class="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-slate-800 text-saand-green flex items-center justify-center text-2xl font-bold flex-shrink-0">
          🏆
        </div>
        <div>
          <h4 class="text-sm font-bold text-saand-dark dark:text-white">احصل على شارات الإنجاز</h4>
          <p class="text-xs text-saand-gray dark:text-slate-400">إكمالك للاختبارات بنجاح يضيف شارات تفاعلية إلى ملفك الشخصي.</p>
        </div>
      </div>
      <router-link
        to="/register"
        class="text-xs font-bold text-saand-teal hover:underline whitespace-nowrap"
      >
        سجل حسابك لحفظ تقدمك ←
      </router-link>
    </div>

  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import api from '../services/api';

const quizzes = ref([]);
const isLoading = ref(true);
const errorMessage = ref('');

const loadQuizzes = async () => {
  isLoading.value = true;
  errorMessage.value = '';
  try {
    const response = await api.get('/quizzes');
    quizzes.value = response.data?.data || [];
  } catch (error) {
    console.error('خطأ في جلب الاختبارات:', error);
    errorMessage.value = error.response?.data?.message || 'تعذر الاتصال بسيرفر الاختبارات. تأكد من تشغيل php artisan serve.';
  } finally {
    isLoading.value = false;
  }
};

const handleSeeded = () => {
  setTimeout(() => {
    loadQuizzes();
  }, 1200);
};

onMounted(() => {
  loadQuizzes();
});
</script>
