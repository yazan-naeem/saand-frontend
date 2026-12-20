<template>
  <div class="space-y-6">

    <!-- رأس الصفحة مع أزرار الإجراءات السريعة -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-saand-border dark:border-slate-800">
      <div>
        <h1 class="text-2xl font-black text-saand-dark dark:text-white">إدارة الاختبارات والأسئلة والنتائج</h1>
        <p class="text-xs text-saand-gray dark:text-slate-400 mt-1">بناء بنوك الأسئلة التوعوية، تقييم وعي المستخدمين، ومتابعة إحصائيات الأداء.</p>
      </div>

      <div class="flex items-center gap-3">
        <button
          @click="loadInitialData"
          class="p-2.5 rounded-xl border border-saand-border dark:border-slate-700 bg-white dark:bg-slate-800 text-saand-dark dark:text-slate-200 text-xs font-bold hover:bg-slate-50 transition"
          title="تحديث البيانات"
        >
          🔄
        </button>

        <button
          @click="openCreateQuizModal"
          class="px-5 py-2.5 rounded-xl bg-saand-teal hover:bg-[#12667d] text-white text-xs font-bold shadow-md transition flex items-center gap-1.5"
        >
          <span>🎯➕</span>
          <span>إنشاء اختبار جديد</span>
        </button>
      </div>
    </div>

    <!-- التبويبات العلوية: قائمة الاختبارات / تحليلات النتائج -->
    <div class="flex items-center gap-2 border-b border-saand-border dark:border-slate-800 pb-3 text-xs">
      <button
        @click="activeTab = 'quizzes'"
        :class="[
          'px-5 py-2.5 rounded-xl font-bold transition flex items-center gap-2',
          activeTab === 'quizzes' ? 'bg-saand-primary text-white shadow' : 'text-saand-gray dark:text-slate-400 hover:text-saand-dark dark:hover:text-white'
        ]"
      >
        <span>🎯 قائمة الاختبارات المتاحة</span>
        <span class="px-2 py-0.5 rounded-full text-[10px] bg-white/20">{{ quizzes.length }}</span>
      </button>

      <button
        @click="activeTab = 'analytics'"
        :class="[
          'px-5 py-2.5 rounded-xl font-bold transition flex items-center gap-2',
          activeTab === 'analytics' ? 'bg-saand-primary text-white shadow' : 'text-saand-gray dark:text-slate-400 hover:text-saand-dark dark:hover:text-white'
        ]"
      >
        <span>📈 تحليلات نتائج ودرجات المستخدمين</span>
      </button>
    </div>

    <!-- ================= 1. تبويب قائمة الاختبارات ================= -->
    <div v-if="activeTab === 'quizzes'" class="space-y-4">

      <div v-if="isLoading" class="p-12 text-center text-xs text-saand-teal font-bold animate-pulse">
        ⏳ جارِ تحميل بيانات الاختبارات من السيرفر...
      </div>

      <div v-else-if="quizzes.length > 0" class="bg-white dark:bg-slate-900 rounded-2xl border border-saand-border dark:border-slate-800 overflow-hidden shadow-sm">
        <div class="overflow-x-auto">
          <table class="w-full text-start text-xs">
            <thead class="bg-saand-bg dark:bg-slate-800 text-saand-gray dark:text-slate-300 font-bold border-b border-saand-border dark:border-slate-700">
              <tr>
                <th class="p-4">عنوان الاختبار</th>
                <th class="p-4">مستوى الصعوبة</th>
                <th class="p-4">الوقت المقدر</th>
                <th class="p-4 text-center">عدد الأسئلة</th>
                <th class="p-4 text-center">مرات التقديم</th>
                <th class="p-4 text-center">الحالة</th>
                <th class="p-4 text-center">الإجراءات والتحكم</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-saand-border dark:divide-slate-800">
              <tr v-for="quiz in quizzes" :key="quiz.id" class="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition">

                <td class="p-4">
                  <div class="font-bold text-saand-dark dark:text-white">{{ quiz.title }}</div>
                  <div class="text-[11px] text-saand-gray dark:text-slate-400 max-w-sm truncate mt-0.5">{{ quiz.description }}</div>
                </td>

                <td class="p-4">
                  <span
                    :class="[
                      'px-2.5 py-1 rounded-full text-[10px] font-bold border',
                      quiz.difficulty === 'سهل' ? 'bg-emerald-50 dark:bg-emerald-950/40 text-saand-green border-emerald-200 dark:border-emerald-800' :
                      quiz.difficulty === 'متوسط' ? 'bg-amber-50 dark:bg-amber-950/40 text-saand-orange border-amber-200 dark:border-amber-800' :
                      'bg-red-50 dark:bg-red-950/40 text-saand-red border-red-200 dark:border-red-800'
                    ]"
                  >
                    {{ quiz.difficulty }}
                  </span>
                </td>

                <td class="p-4 font-mono text-saand-gray dark:text-slate-300">⏱️ {{ quiz.timeEstimate }}</td>

                <td class="p-4 text-center">
                  <span class="px-2.5 py-1 rounded-lg bg-sky-50 dark:bg-slate-800 text-saand-teal font-bold font-mono">
                    {{ quiz.questionsCount }} أسئلة
                  </span>
                </td>

                <td class="p-4 text-center font-mono font-bold text-saand-dark dark:text-white">
                  {{ quiz.submissionsCount }} مرة
                </td>

                <td class="p-4 text-center">
                  <span
                    :class="[
                      'px-2.5 py-0.5 rounded-full text-[10px] font-bold',
                      quiz.status === 'published' ? 'bg-emerald-100 text-saand-green' : 'bg-slate-200 text-slate-600'
                    ]"
                  >
                    {{ quiz.status === 'published' ? 'منشور' : 'مسودة' }}
                  </span>
                </td>

                <td class="p-4 text-center">
                  <div class="flex items-center justify-center gap-2">
                    <button
                      @click="openQuestionsModal(quiz)"
                      class="px-2.5 py-1 rounded-lg bg-sky-50 dark:bg-slate-800 text-saand-teal hover:bg-sky-100 font-bold transition flex items-center gap-1"
                      title="إدارة الأسئلة"
                    >
                      <span>📝</span>
                      <span>الأسئلة</span>
                    </button>
                    <button
                      @click="openEditQuizModal(quiz)"
                      class="p-1.5 rounded-lg text-saand-primary dark:text-sky-400 hover:bg-sky-50 dark:hover:bg-slate-800"
                      title="تعديل الاختبار"
                    >
                      ✏️
                    </button>
                    <button
                      @click="handleDeleteQuiz(quiz)"
                      class="p-1.5 rounded-lg text-saand-red hover:bg-red-50 dark:hover:bg-red-950/40"
                      title="حذف الاختبار"
                    >
                      🗑️
                    </button>
                  </div>
                </td>

              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div v-else class="p-12 text-center text-xs text-saand-gray dark:text-slate-400 bg-white dark:bg-slate-900 rounded-2xl border border-saand-border dark:border-slate-800">
        لا توجد اختبارات مضافة حالياً. اضغط على "إنشاء اختبار جديد" للبدء.
      </div>

    </div>

    <!-- ================= 2. تبويب تحليلات ونتائج المستخدمين ================= -->
    <div v-else-if="activeTab === 'analytics'" class="space-y-6">

      <!-- بطاقات مؤشرات نتائج الاختبارات -->
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div class="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-saand-border dark:border-slate-800 flex items-center gap-4">
          <div class="w-12 h-12 rounded-xl bg-sky-50 dark:bg-slate-800 text-saand-primary text-xl font-bold flex items-center justify-center">
            🎯
          </div>
          <div>
            <div class="text-2xl font-black text-saand-dark dark:text-white">{{ analytics.totalSubmissions }}</div>
            <div class="text-xs text-saand-gray dark:text-slate-400">إجمالي الاختبارات المنجزة</div>
          </div>
        </div>

        <div class="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-saand-border dark:border-slate-800 flex items-center gap-4">
          <div class="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-slate-800 text-saand-green text-xl font-bold flex items-center justify-center">
            📊
          </div>
          <div>
            <div class="text-2xl font-black text-saand-dark dark:text-white">{{ analytics.avgScore }}%</div>
            <div class="text-xs text-saand-gray dark:text-slate-400">متوسط درجات وعي المستخدمين</div>
          </div>
        </div>

        <div class="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-saand-border dark:border-slate-800 flex items-center gap-4">
          <div class="w-12 h-12 rounded-xl bg-teal-50 dark:bg-slate-800 text-saand-teal text-xl font-bold flex items-center justify-center">
            🏆
          </div>
          <div>
            <div class="text-2xl font-black text-saand-dark dark:text-white">{{ analytics.passRate }}%</div>
            <div class="text-xs text-saand-gray dark:text-slate-400">نسبة الاجتياز الإجمالية</div>
          </div>
        </div>
      </div>

      <!-- جدول آخر التقديمات ونتائج المستخدمين الحية -->
      <div class="bg-white dark:bg-slate-900 rounded-2xl border border-saand-border dark:border-slate-800 overflow-hidden shadow-sm space-y-3 p-5">
        <h3 class="text-sm font-bold text-saand-dark dark:text-white">سجل آخر تقديمات المستخدمين للاختبارات</h3>

        <div class="overflow-x-auto">
          <table class="w-full text-start text-xs">
            <thead class="bg-saand-bg dark:bg-slate-800 text-saand-gray dark:text-slate-300 font-bold border-b border-saand-border dark:border-slate-700">
              <tr>
                <th class="p-3">اسم المستخدم</th>
                <th class="p-3">اسم الاختبار</th>
                <th class="p-3">الدرجة</th>
                <th class="p-3">النسبة المئوية</th>
                <th class="p-3">تاريخ ووقت الإنجاز</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-saand-border dark:divide-slate-800">
              <tr v-for="res in analytics.recentResults" :key="res.id" class="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                <td class="p-3">
                  <div class="font-bold text-saand-dark dark:text-white">{{ res.userName }}</div>
                  <div class="text-[10px] text-saand-gray font-mono">@{{ res.userHandle }}</div>
                </td>
                <td class="p-3 font-medium text-saand-dark dark:text-slate-200">{{ res.quizTitle }}</td>
                <td class="p-3 font-mono font-bold">{{ res.score }}</td>
                <td class="p-3">
                  <span
                    :class="[
                      'px-2 py-0.5 rounded-full text-[10px] font-bold',
                      res.percentage >= 80 ? 'bg-emerald-50 text-saand-green' :
                      res.percentage >= 60 ? 'bg-amber-50 text-saand-orange' : 'bg-red-50 text-saand-red'
                    ]"
                  >
                    {{ res.percentage }}%
                  </span>
                </td>
                <td class="p-3 font-mono text-saand-gray dark:text-slate-400">{{ res.completedAt }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

    </div>

    <!-- ================= 3. نافذة إنشاء / تعديل اختبار (Quiz Modal) ================= -->
    <div v-if="showQuizModal" class="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div class="bg-white dark:bg-slate-900 rounded-3xl max-w-md w-full p-6 sm:p-8 space-y-4 border border-saand-border dark:border-slate-800 shadow-2xl">
        <div class="flex items-center justify-between border-b border-saand-border dark:border-slate-800 pb-3">
          <h3 class="text-sm font-bold text-saand-dark dark:text-white">
            {{ isEditingQuiz ? 'تعديل بيانات الاختبار التفاعلي' : 'إنشاء اختبار تفاعلي جديد' }}
          </h3>
          <button @click="showQuizModal = false" class="text-saand-gray hover:text-saand-dark text-base font-bold">✕</button>
        </div>

        <form @submit.prevent="saveQuizForm" class="space-y-3 text-xs">
          <div>
            <label class="block font-bold text-saand-dark dark:text-slate-300 mb-1">عنوان الاختبار:</label>
            <input v-model="quizForm.title" required type="text" placeholder="مثال: اختبار أمان كلمات المرور والمصادقة" class="w-full px-3 py-2 rounded-xl border border-saand-border dark:border-slate-700 bg-saand-bg dark:bg-slate-800 text-saand-dark dark:text-white" />
          </div>

          <div>
            <label class="block font-bold text-saand-dark dark:text-slate-300 mb-1">وصف مختصر للاختبار:</label>
            <textarea v-model="quizForm.description" rows="2" required placeholder="ما الذي يقيسه هذا الاختبار للمستخدم؟" class="w-full px-3 py-2 rounded-xl border border-saand-border dark:border-slate-700 bg-saand-bg dark:bg-slate-800 text-saand-dark dark:text-white"></textarea>
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block font-bold text-saand-dark dark:text-slate-300 mb-1">مستوى الصعوبة:</label>
              <select v-model="quizForm.difficulty" class="w-full px-3 py-2 rounded-xl border border-saand-border dark:border-slate-700 bg-saand-bg dark:bg-slate-800 text-saand-dark dark:text-white">
                <option value="سهل">سهل</option>
                <option value="متوسط">متوسط</option>
                <option value="صعب">صعب</option>
              </select>
            </div>

            <div>
              <label class="block font-bold text-saand-dark dark:text-slate-300 mb-1">الوقت المقدر:</label>
              <input v-model="quizForm.time_estimate" required placeholder="مثال: 5 دقائق" class="w-full px-3 py-2 rounded-xl border border-saand-border dark:border-slate-700 bg-saand-bg dark:bg-slate-800 text-saand-dark dark:text-white" />
            </div>
          </div>

          <div>
            <label class="block font-bold text-saand-dark dark:text-slate-300 mb-1">حالة النشر:</label>
            <select v-model="quizForm.status" class="w-full px-3 py-2 rounded-xl border border-saand-border dark:border-slate-700 bg-saand-bg dark:bg-slate-800 text-saand-dark dark:text-white">
              <option value="published">منشور فوراً للجمهور</option>
              <option value="draft">حفظ كمسودة غير معلنة</option>
            </select>
          </div>

          <div class="flex items-center justify-end gap-3 pt-4 border-t border-saand-border dark:border-slate-800">
            <button type="button" @click="showQuizModal = false" class="px-4 py-2 rounded-xl border border-saand-border dark:border-slate-700 text-saand-gray font-bold">إلغاء</button>
            <button type="submit" class="px-5 py-2 rounded-xl bg-saand-teal hover:bg-[#12667d] text-white font-bold transition shadow-sm">
              {{ isEditingQuiz ? 'تحديث الاختبار' : 'حفظ وإنشاء الاختبار' }}
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- ================= 4. نافذة إدارة الأسئلة التابعة للاختبار (Questions Modal) ================= -->
    <div v-if="showQuestionsModal && selectedQuiz" class="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div class="bg-white dark:bg-slate-900 rounded-3xl max-w-3xl w-full p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto border border-saand-border dark:border-slate-800 shadow-2xl">

        <div class="flex items-center justify-between border-b border-saand-border dark:border-slate-800 pb-3">
          <div>
            <span class="text-[10px] text-saand-teal font-bold uppercase">بنك الأسئلة التفاعلي</span>
            <h3 class="text-base font-bold text-saand-dark dark:text-white">{{ selectedQuiz.title }}</h3>
          </div>
          <button @click="showQuestionsModal = false" class="text-saand-gray hover:text-saand-dark text-lg font-bold">✕</button>
        </div>

        <!-- قائمة الأسئلة الحالية -->
        <div class="space-y-3">
          <div class="flex items-center justify-between">
            <h4 class="text-xs font-bold text-saand-dark dark:text-white">الأسئلة المعتمدة الحالية ({{ currentQuestions.length }}):</h4>
          </div>

          <div v-if="currentQuestions.length > 0" class="space-y-3 max-h-56 overflow-y-auto">
            <div
              v-for="(q, qIndex) in currentQuestions"
              :key="q.id"
              class="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-2 text-xs"
            >
              <div class="flex items-start justify-between gap-3">
                <span class="font-bold text-saand-dark dark:text-white">{{ qIndex + 1 }}. {{ q.questionText }}</span>
                <button @click="handleDeleteQuestion(q.id)" class="text-saand-red hover:underline font-bold text-[11px] whitespace-nowrap">
                  حذف 🗑️
                </button>
              </div>

              <!-- الخيارات والإجابة الصحيحة -->
              <div class="grid grid-cols-2 gap-2 text-[11px]">
                <div
                  v-for="(opt, optIdx) in q.options"
                  :key="optIdx"
                  :class="[
                    'p-1.5 rounded-lg border',
                    optIdx === q.correctAnswer ? 'bg-emerald-50 dark:bg-emerald-950/40 text-saand-green border-emerald-300 font-bold' : 'bg-white dark:bg-slate-700/50 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-600'
                  ]"
                >
                  {{ optIdx + 1 }}) {{ opt }}
                  <span v-if="optIdx === q.correctAnswer" class="ms-1">✓ (صحيحة)</span>
                </div>
              </div>

              <div v-if="q.explanation" class="text-[10px] text-saand-gray dark:text-slate-400 bg-white/70 dark:bg-slate-900/60 p-2 rounded border border-slate-100 dark:border-slate-700">
                💡 <strong>التفسير:</strong> {{ q.explanation }}
              </div>
            </div>
          </div>
          <div v-else class="text-xs text-saand-gray p-4 bg-slate-50 dark:bg-slate-800 rounded-xl text-center">
            لا توجد أسئلة مضافة لهذا الاختبار حتى الآن. أضف أول سؤال أدناه!
          </div>
        </div>

        <!-- نموذج إضافة سؤال جديد -->
        <div class="p-4 rounded-2xl bg-sky-50/50 dark:bg-slate-800/70 border border-saand-teal/30 space-y-3">
          <h4 class="text-xs font-bold text-saand-dark dark:text-white flex items-center gap-1.5">
            <span>➕</span>
            <span>إضافة سؤال جديد للاختبار:</span>
          </h4>

          <form @submit.prevent="handleAddQuestion" class="space-y-3 text-xs">
            <div>
              <input
                v-model="newQuestionForm.questionText"
                required
                type="text"
                placeholder="نص السؤال (مثال: ما هو الإجراء الصحيح عند استلام رسالة احتيالية؟)"
                class="w-full px-3 py-2 rounded-xl border border-saand-border dark:border-slate-700 bg-white dark:bg-slate-800 text-saand-dark dark:text-white"
              />
            </div>

            <!-- خيارات الإجابة الأربعة -->
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div v-for="n in 4" :key="n" class="flex items-center gap-2 bg-white dark:bg-slate-800 p-2 rounded-xl border border-slate-200 dark:border-slate-700">
                <input
                  type="radio"
                  :name="'correct-opt'"
                  :value="n - 1"
                  v-model="newQuestionForm.correctAnswer"
                  required
                  title="حدد هذا الخيار كإجابة صحيحة"
                />
                <input
                  v-model="newQuestionForm.options[n - 1]"
                  required
                  type="text"
                  :placeholder="'الخيار ' + n"
                  class="w-full bg-transparent border-none text-xs focus:outline-none text-saand-dark dark:text-white"
                />
              </div>
            </div>

            <div>
              <input
                v-model="newQuestionForm.explanation"
                type="text"
                placeholder="التفسير الأمني التوعوي للحل (يظهر للمستخدم بعد الإجابة)..."
                class="w-full px-3 py-2 rounded-xl border border-saand-border dark:border-slate-700 bg-white dark:bg-slate-800 text-saand-dark dark:text-white"
              />
            </div>

            <div class="flex justify-end">
              <button
                type="submit"
                class="px-5 py-2 rounded-xl bg-saand-teal hover:bg-[#12667d] text-white font-bold transition shadow-sm"
              >
                حفظ وإضافة السؤال بنجاح
              </button>
            </div>
          </form>
        </div>

      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue';
import api from '../../services/api';

const activeTab = ref('quizzes');
const quizzes = ref([]);
const isLoading = ref(true);

const analytics = reactive({
  totalSubmissions: 0,
  avgScore: 0,
  passRate: 0,
  recentResults: []
});

// نموذج الاختبار
const showQuizModal = ref(false);
const isEditingQuiz = ref(false);
const currentQuizId = ref(null);

const quizForm = reactive({
  title: '',
  description: '',
  difficulty: 'متوسط',
  time_estimate: '4 دقائق',
  status: 'published'
});

// نموذج الأسئلة
const showQuestionsModal = ref(false);
const selectedQuiz = ref(null);
const currentQuestions = ref([]);

const newQuestionForm = reactive({
  questionText: '',
  options: ['', '', '', ''],
  correctAnswer: 0,
  explanation: ''
});

// جلب البيانات الأولية
const loadInitialData = async () => {
  isLoading.value = true;
  try {
    const [quizRes, analyticsRes] = await Promise.all([
      api.get('/admin/quizzes'),
      api.get('/admin/quizzes-analytics')
    ]);

    quizzes.value = quizRes.data.data || [];

    if (analyticsRes.data?.data) {
      Object.assign(analytics, analyticsRes.data.data);
    }
  } catch (error) {
    console.error('تعذر جلب بيانات الاختبارات:', error);
  } finally {
    isLoading.value = false;
  }
};

onMounted(() => {
  loadInitialData();
});

// إنشاء اختبار جديد
const openCreateQuizModal = () => {
  isEditingQuiz.value = false;
  currentQuizId.value = null;
  quizForm.title = '';
  quizForm.description = '';
  quizForm.difficulty = 'متوسط';
  quizForm.time_estimate = '4 دقائق';
  quizForm.status = 'published';
  showQuizModal.value = true;
};

// تعديل اختبار
const openEditQuizModal = (quiz) => {
  isEditingQuiz.value = true;
  currentQuizId.value = quiz.id;
  quizForm.title = quiz.title;
  quizForm.description = quiz.description;
  quizForm.difficulty = quiz.difficulty;
  quizForm.time_estimate = quiz.timeEstimate;
  quizForm.status = quiz.status;
  showQuizModal.value = true;
};

// حفظ الاختبار
const saveQuizForm = async () => {
  try {
    if (isEditingQuiz.value) {
      await api.put(`/admin/quizzes/${currentQuizId.value}`, quizForm);
      alert('تم تحديث الاختبار بنجاح!');
    } else {
      await api.post('/admin/quizzes', quizForm);
      alert('تم إنشاء الاختبار الجديد بنجاح!');
    }
    showQuizModal.value = false;
    await loadInitialData();
  } catch (err) {
    alert(err.response?.data?.message || 'حدث خطأ أثناء حفظ الاختبار.');
  }
};

// حذف اختبار
const handleDeleteQuiz = async (quiz) => {
  if (confirm(`هل أنت متأكد من حذف اختبار "${quiz.title}"؟ سيتم حذف جميع الأسئلة والنتائج المسجلة به نهائياً.`)) {
    try {
      await api.delete(`/admin/quizzes/${quiz.id}`);
      await loadInitialData();
    } catch (err) {
      alert('فشل حذف الاختبار.');
    }
  }
};

// فتح نافذة إدارة أسئلة الاختبار
const openQuestionsModal = async (quiz) => {
  selectedQuiz.value = quiz;
  showQuestionsModal.value = true;
  await loadQuizQuestions(quiz.id);
};

const loadQuizQuestions = async (quizId) => {
  try {
    const res = await api.get(`/admin/quizzes/${quizId}/questions`);
    currentQuestions.value = res.data.data || [];
  } catch (err) {
    console.error('فشل جلب الأسئلة');
  }
};

// إضافة سؤال جديد
const handleAddQuestion = async () => {
  try {
    await api.post(`/admin/quizzes/${selectedQuiz.value.id}/questions`, {
      questionText: newQuestionForm.questionText,
      options: newQuestionForm.options,
      correctAnswer: newQuestionForm.correctAnswer,
      explanation: newQuestionForm.explanation
    });

    alert('تمت إضافة السؤال بنجاح!');
    newQuestionForm.questionText = '';
    newQuestionForm.options = ['', '', '', ''];
    newQuestionForm.correctAnswer = 0;
    newQuestionForm.explanation = '';

    await loadQuizQuestions(selectedQuiz.value.id);
    await loadInitialData();
  } catch (err) {
    alert(err.response?.data?.message || 'فشل إضافة السؤال');
  }
};

// حذف سؤال
const handleDeleteQuestion = async (questionId) => {
  if (confirm('هل أنت متأكد من حذف هذا السؤال؟')) {
    try {
      await api.delete(`/admin/questions/${questionId}`);
      await loadQuizQuestions(selectedQuiz.value.id);
      await loadInitialData();
    } catch (err) {
      alert('فشل حذف السؤال.');
    }
  }
};
</script>
