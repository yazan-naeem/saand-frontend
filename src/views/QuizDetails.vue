<template>
  <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

    <!-- حالة التحميل من السيرفر -->
    <div v-if="isLoading" class="text-center py-20 bg-white dark:bg-slate-900 rounded-2xl border border-saand-border dark:border-slate-800 space-y-3 animate-pulse">
      <div class="text-3xl">⏳</div>
      <h2 class="text-sm font-bold text-saand-dark dark:text-white">جارِ تجهيز أسئلة الاختبار من السيرفر...</h2>
    </div>

    <!-- حالة الخطأ أو عدم وجود الاختبار -->
    <div v-else-if="!quiz" class="text-center py-20 bg-white dark:bg-slate-900 rounded-2xl border border-saand-border dark:border-slate-800 space-y-4">
      <div class="text-3xl">⚠️</div>
      <h2 class="text-lg font-bold text-saand-dark dark:text-white">الاختبار غير متوفر حالياً</h2>
      <router-link to="/quizzes" class="text-xs font-bold text-saand-primary dark:text-saand-teal underline">الرجوع للاختبارات</router-link>
    </div>

    <!-- 1. شاشة الأسئلة التفاعلية (أثناء الاختبار) -->
    <div v-else-if="!isCompleted" class="space-y-6">

      <!-- شريط معلومات التقدم -->
      <div class="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-saand-border dark:border-slate-800 shadow-sm space-y-4">
        <div class="flex items-center justify-between text-xs">
          <span class="font-bold text-saand-dark dark:text-white">{{ quiz.title }}</span>
          <span class="text-saand-teal font-bold">السؤال {{ currentIndex + 1 }} من {{ totalQuestions }}</span>
        </div>

        <div class="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2.5 overflow-hidden">
          <div
            class="bg-saand-teal h-2.5 rounded-full transition-all duration-300"
            :style="{ width: `${((currentIndex + 1) / totalQuestions) * 100}%` }"
          ></div>
        </div>
      </div>

      <!-- بطاقة السؤال والخيارات -->
      <div class="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border border-saand-border dark:border-slate-800 shadow-sm space-y-6">
        <h2 class="text-base sm:text-lg font-black text-saand-dark dark:text-white leading-relaxed">
          {{ currentQuestion.questionText }}
        </h2>

        <!-- قائمة الخيارات -->
        <div class="space-y-3">
          <button
            v-for="(option, idx) in currentQuestion.options"
            :key="idx"
            @click="selectOption(idx)"
            :class="[
              'w-full text-start p-4 rounded-xl border text-xs sm:text-sm font-medium transition-all flex items-center justify-between',
              selectedAnswers[currentIndex] === idx
                ? 'border-saand-primary bg-sky-50/60 dark:bg-slate-800 text-saand-dark dark:text-white ring-2 ring-saand-primary/30 font-bold'
                : 'border-saand-border dark:border-slate-700 bg-white dark:bg-slate-800/50 text-saand-dark dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
            ]"
          >
            <span>{{ option }}</span>
            <span
              :class="[
                'w-5 h-5 rounded-full border flex items-center justify-center text-xs flex-shrink-0 ms-3',
                selectedAnswers[currentIndex] === idx ? 'border-saand-primary bg-saand-primary text-white' : 'border-slate-300 dark:border-slate-600'
              ]"
            >
              {{ selectedAnswers[currentIndex] === idx ? '✓' : '' }}
            </span>
          </button>
        </div>

        <!-- أزرار التنقل -->
        <div class="flex items-center justify-between pt-6 border-t border-saand-border dark:border-slate-800">
          <button
            @click="previousQuestion"
            :disabled="currentIndex === 0"
            class="px-5 py-2.5 rounded-xl border border-saand-border dark:border-slate-700 text-xs font-bold text-saand-gray dark:text-slate-400 hover:text-saand-dark dark:hover:text-white disabled:opacity-40"
          >
            السابق
          </button>

          <button
            v-if="currentIndex < totalQuestions - 1"
            @click="nextQuestion"
            :disabled="selectedAnswers[currentIndex] === undefined"
            class="px-6 py-2.5 rounded-xl bg-saand-primary hover:bg-saand-dark dark:bg-saand-teal dark:hover:bg-[#12667d] text-white text-xs font-bold disabled:opacity-50 transition"
          >
            التالي
          </button>

          <button
            v-else
            @click="finishQuiz"
            :disabled="selectedAnswers[currentIndex] === undefined"
            class="px-7 py-2.5 rounded-xl bg-saand-green hover:bg-emerald-700 text-white text-xs font-bold disabled:opacity-50 shadow transition"
          >
            إرسال وإنهاء الاختبار
          </button>
        </div>
      </div>
    </div>

    <!-- 2. شاشة النتائج والتحليل (بعد انتهاء الاختبار) -->
    <div v-else class="space-y-8">

      <!-- بطاقة النتيجة الإجمالية -->
      <div class="bg-white dark:bg-slate-900 rounded-3xl border border-saand-border dark:border-slate-800 p-8 text-center space-y-6 shadow-sm">
        <div class="w-20 h-20 mx-auto rounded-full flex items-center justify-center text-3xl font-black" :class="scoreMeta.bgColor">
          {{ scoreMeta.icon }}
        </div>

        <div class="space-y-2">
          <h2 class="text-2xl font-black text-saand-dark dark:text-white">{{ scoreMeta.title }}</h2>
          <p class="text-xs text-saand-gray dark:text-slate-400 max-w-md mx-auto">{{ scoreMeta.message }}</p>
        </div>

        <div class="grid grid-cols-3 gap-4 max-w-lg mx-auto py-4 border-y border-saand-border dark:border-slate-800">
          <div>
            <div class="text-2xl font-black text-saand-teal">{{ calculatedScore }} / {{ totalQuestions }}</div>
            <div class="text-[11px] text-saand-gray dark:text-slate-400">الدرجة النهائية</div>
          </div>
          <div>
            <div class="text-2xl font-black text-saand-green">{{ correctCount }}</div>
            <div class="text-[11px] text-saand-gray dark:text-slate-400">إجابات صحيحة</div>
          </div>
          <div>
            <div class="text-2xl font-black text-saand-red">{{ wrongCount }}</div>
            <div class="text-[11px] text-saand-gray dark:text-slate-400">إجابات خاطئة</div>
          </div>
        </div>

        <div class="flex flex-wrap items-center justify-center gap-4 pt-2">
          <button
            @click="restartQuiz"
            class="px-6 py-2.5 bg-saand-primary hover:bg-saand-dark dark:bg-saand-teal text-white text-xs font-bold rounded-xl transition"
          >
            إعادة المحاولة
          </button>
          <router-link
            to="/quizzes"
            class="px-6 py-2.5 bg-saand-bg dark:bg-slate-800 text-saand-dark dark:text-slate-200 border border-saand-border dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 text-xs font-bold rounded-xl transition"
          >
            استعراض اختبارات أخرى
          </router-link>
        </div>
      </div>

      <!-- مراجعة تفصيلية للإجابات -->
      <div class="space-y-4">
        <h3 class="text-base font-bold text-saand-dark dark:text-white">مراجعة الإجابات وشروحاتها التوعوية:</h3>

        <div
          v-for="(q, index) in quiz.questions"
          :key="q.id"
          class="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-saand-border dark:border-slate-800 space-y-3"
        >
          <div class="flex items-start justify-between gap-3">
            <h4 class="text-sm font-bold text-saand-dark dark:text-white leading-relaxed">
              {{ index + 1 }}. {{ q.questionText }}
            </h4>
            <span
              :class="[
                'px-2.5 py-1 rounded-full text-[11px] font-bold whitespace-nowrap',
                selectedAnswers[index] === q.correctAnswer
                  ? 'bg-emerald-50 dark:bg-emerald-950/40 text-saand-green border border-emerald-200 dark:border-emerald-800'
                  : 'bg-red-50 dark:bg-red-950/40 text-saand-red border border-red-200 dark:border-red-800'
              ]"
            >
              {{ selectedAnswers[index] === q.correctAnswer ? 'إجابة صحيحة ✓' : 'إجابة غير صحيحة ✗' }}
            </span>
          </div>

          <div class="text-xs space-y-1.5 pt-2">
            <div class="text-saand-gray dark:text-slate-400">
              إجابتك: <span class="font-bold text-saand-dark dark:text-white">{{ q.options[selectedAnswers[index]] }}</span>
            </div>
            <div v-if="selectedAnswers[index] !== q.correctAnswer" class="text-saand-green font-bold">
              الإجابة الصحيحة: {{ q.options[q.correctAnswer] }}
            </div>
          </div>

          <div class="p-3 bg-sky-50/70 dark:bg-slate-800/80 border border-saand-teal/20 dark:border-slate-700 rounded-xl text-xs text-saand-dark dark:text-slate-200 leading-relaxed">
            <strong class="font-bold text-saand-teal">💡 التوضيح الأمني: </strong>
            {{ q.explanation }}
          </div>
        </div>
      </div>

    </div>

  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { useAuthStore } from '../stores/auth';
import api from '../services/api';

const route = useRoute();
const authStore = useAuthStore();

const quiz = ref(null);
const isLoading = ref(true);
const currentIndex = ref(0);
const selectedAnswers = ref({});
const isCompleted = ref(false);

onMounted(async () => {
  isLoading.value = true;
  try {
    const response = await api.get(`/quizzes/${route.params.id}`);
    quiz.value = response.data.data;
  } catch (error) {
    console.error('تعذر جلب تفاصيل الاختبار:', error);
  } finally {
    isLoading.value = false;
  }
});

const totalQuestions = computed(() => quiz.value?.questions?.length || 0);
const currentQuestion = computed(() => quiz.value?.questions[currentIndex.value] || {});

const selectOption = (idx) => {
  selectedAnswers.value[currentIndex.value] = idx;
};

const nextQuestion = () => {
  if (currentIndex.value < totalQuestions.value - 1) {
    currentIndex.value++;
  }
};

const previousQuestion = () => {
  if (currentIndex.value > 0) {
    currentIndex.value--;
  }
};

const calculatedScore = computed(() => {
  if (!quiz.value?.questions) return 0;
  return quiz.value.questions.reduce((score, q, idx) => {
    return score + (selectedAnswers.value[idx] === q.correctAnswer ? 1 : 0);
  }, 0);
});

const correctCount = computed(() => calculatedScore.value);
const wrongCount = computed(() => totalQuestions.value - calculatedScore.value);

const scoreMeta = computed(() => {
  const percentage = (calculatedScore.value / totalQuestions.value) * 100;
  if (percentage >= 80) {
    return {
      title: 'أداء متميز ووعي أمني رفيع! 🛡️',
      message: 'لديك فهم ممتاز لأساليب التهديد وكيفية تجنبها. استمر في نشر الوعي.',
      icon: '🥇',
      bgColor: 'bg-emerald-50 dark:bg-emerald-950/40 text-saand-green border border-emerald-200 dark:border-emerald-800'
    };
  } else if (percentage >= 50) {
    return {
      title: 'أداء جيد مع إمكانية للتطوير ⚡',
      message: 'تمتلك أساسيات جيدة، ومراجعة الإرشادات الموضحة أدناه ستساعدك على سد بعض الثغرات.',
      icon: '🥈',
      bgColor: 'bg-amber-50 dark:bg-amber-950/40 text-saand-orange border border-amber-200 dark:border-amber-800'
    };
  } else {
    return {
      title: 'تحتاج إلى تعزيز حصانتك الرقمية ⚠️',
      message: 'بعض الإجابات تشير إلى مخاطر قد تقع فيها. نوصيك بمطالعة مقالات التوعية ذات الصلة.',
      icon: '🎯',
      bgColor: 'bg-red-50 dark:bg-red-950/40 text-saand-red border border-red-200 dark:border-red-800'
    };
  }
});

const finishQuiz = () => {
  isCompleted.value = true;
  // حفظ النتيجة في السيرفر وقاعدة البيانات
  authStore.saveQuizResult({
    quizId: quiz.value.id,
    quizTitle: quiz.value.title,
    score: calculatedScore.value,
    total: totalQuestions.value,
    percentage: Math.round((calculatedScore.value / totalQuestions.value) * 100),
  });
};

const restartQuiz = () => {
  currentIndex.value = 0;
  selectedAnswers.value = {};
  isCompleted.value = false;
};
</script>
