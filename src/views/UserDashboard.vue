<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">

    <!-- بطاقة الترحيب ورأس اللوحة مع ميزة رفع الصورة الشخصية -->
    <div class="bg-white dark:bg-slate-900 rounded-3xl border border-saand-border dark:border-slate-800 p-6 sm:p-8 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6 transition-colors">
      <div class="flex items-center gap-5">

        <!-- الصورة الشخصية مع زر التعديل المباشر -->
        <div class="relative group">
          <div class="w-20 h-20 rounded-2xl overflow-hidden border-2 border-saand-teal/30 bg-saand-teal text-white flex items-center justify-center font-black text-3xl shadow-sm">
            <img
              v-if="authStore.user?.avatar"
              :src="authStore.user.avatar"
              :alt="authStore.user.fullName"
              class="w-full h-full object-cover"
            />
            <span v-else>{{ authStore.user?.fullName?.charAt(0) || 'س' }}</span>
          </div>

          <label
            class="absolute -bottom-2 -left-2 bg-saand-dark hover:bg-saand-teal text-white p-2 rounded-xl shadow-md cursor-pointer transition transform hover:scale-105"
            title="تغيير الصورة الشخصية"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <input
              type="file"
              accept="image/*"
              class="hidden"
              @change="handleAvatarUpload"
            />
          </label>
        </div>

        <div class="space-y-1 text-start">
          <div class="flex items-center gap-2">
            <h1 class="text-2xl font-black text-saand-dark dark:text-white">{{ authStore.user?.fullName }}</h1>
            <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-sky-50 dark:bg-slate-800 text-saand-teal border border-saand-teal/30">
              {{ authStore.userRole === 'admin' ? 'مدير عام' : authStore.userRole === 'moderator' ? 'مشرف محتوى' : 'عضو مسجل' }}
            </span>
          </div>
          <p class="text-xs text-saand-gray dark:text-slate-400 font-mono">{{ authStore.user?.email }} • @{{ authStore.user?.username }}</p>

          <div v-if="authStore.user?.avatar" class="pt-1">
            <button
              @click="removeAvatar"
              class="text-[11px] text-saand-red hover:underline font-bold"
            >
              حذف الصورة
            </button>
          </div>
        </div>
      </div>

      <div class="flex items-center gap-3">
        <router-link
          v-if="authStore.isAdmin"
          to="/admin"
          class="px-4 py-2 bg-saand-dark dark:bg-saand-teal text-white rounded-xl text-xs font-bold hover:bg-slate-800 transition"
        >
          لوحة الإدارة ⚙️
        </router-link>
        <button
          @click="authStore.logout(); $router.push('/')"
          class="px-4 py-2 bg-red-50 dark:bg-red-950/40 text-saand-red border border-red-200 dark:border-red-900 rounded-xl text-xs font-bold hover:bg-red-100 transition"
        >
          تسجيل الخروج
        </button>
      </div>
    </div>

    <!-- شبكة الإحصائيات السريعة للمستخدم -->
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-6">
      <div class="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-saand-border dark:border-slate-800 flex items-center gap-4">
        <div class="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-slate-800 text-saand-green flex items-center justify-center text-xl font-bold">
          📝
        </div>
        <div>
          <div class="text-2xl font-black text-saand-dark dark:text-white">{{ completedQuizzes.length }}</div>
          <div class="text-xs text-saand-gray dark:text-slate-400">الاختبارات المنجزة</div>
        </div>
      </div>

      <div class="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-saand-border dark:border-slate-800 flex items-center gap-4">
        <div class="w-12 h-12 rounded-xl bg-sky-50 dark:bg-slate-800 text-saand-teal flex items-center justify-center text-xl font-bold">
          ⭐
        </div>
        <div>
          <div class="text-2xl font-black text-saand-dark dark:text-white">{{ averageScore }}%</div>
          <div class="text-xs text-saand-gray dark:text-slate-400">متوسط درجات الأمان</div>
        </div>
      </div>

      <div class="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-saand-border dark:border-slate-800 flex items-center gap-4">
        <div class="w-12 h-12 rounded-xl bg-amber-50 dark:bg-slate-800 text-saand-orange flex items-center justify-center text-xl font-bold">
          🔖
        </div>
        <div>
          <div class="text-2xl font-black text-saand-dark dark:text-white">{{ bookmarkedArticles.length }}</div>
          <div class="text-xs text-saand-gray dark:text-slate-400">المقالات المحفوظة</div>
        </div>
      </div>
    </div>

    <!-- تبويبات لوحة المستخدم -->
    <div class="space-y-6">
      <div class="flex items-center gap-2 border-b border-saand-border dark:border-slate-800 pb-3 overflow-x-auto text-xs">
        <button
          @click="currentTab = 'bookmarks'"
          :class="[
            'px-5 py-2.5 rounded-xl font-bold transition whitespace-nowrap',
            currentTab === 'bookmarks' ? 'bg-saand-primary text-white shadow-sm' : 'text-saand-gray dark:text-slate-400 hover:text-saand-dark dark:hover:text-white'
          ]"
        >
          المقالات المحفوظة ({{ bookmarkedArticles.length }})
        </button>

        <button
          @click="currentTab = 'quizzes'"
          :class="[
            'px-5 py-2.5 rounded-xl font-bold transition whitespace-nowrap',
            currentTab === 'quizzes' ? 'bg-saand-primary text-white shadow-sm' : 'text-saand-gray dark:text-slate-400 hover:text-saand-dark dark:hover:text-white'
          ]"
        >
          سجل الاختبارات ({{ completedQuizzes.length }})
        </button>

        <button
          @click="currentTab = 'badges'"
          :class="[
            'px-5 py-2.5 rounded-xl font-bold transition whitespace-nowrap',
            currentTab === 'badges' ? 'bg-saand-primary text-white shadow-sm' : 'text-saand-gray dark:text-slate-400 hover:text-saand-dark dark:hover:text-white'
          ]"
        >
          شارات الإنجاز والوعي
        </button>

        <!-- التبويب الجديد لتعديل البيانات -->
        <button
          @click="currentTab = 'edit-profile'"
          :class="[
            'px-5 py-2.5 rounded-xl font-bold transition whitespace-nowrap flex items-center gap-1.5',
            currentTab === 'edit-profile' ? 'bg-saand-teal text-white shadow-sm' : 'text-saand-gray dark:text-slate-400 hover:text-saand-dark dark:hover:text-white'
          ]"
        >
          <span>✏️</span>
          <span>تعديل بياناتي</span>
        </button>
      </div>

      <!-- تبويب 1: المقالات المحفوظة -->
      <div v-if="currentTab === 'bookmarks'">
        <div v-if="bookmarkedArticles.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <ArticleCard
            v-for="article in bookmarkedArticles"
            :key="article.id"
            :article="article"
          />
        </div>
        <div v-else class="bg-white dark:bg-slate-900 rounded-2xl border border-saand-border dark:border-slate-800 p-12 text-center space-y-3">
          <div class="text-3xl">🔖</div>
          <h3 class="text-base font-bold text-saand-dark dark:text-white">لا توجد مقالات محفوظة في قائمتك</h3>
          <p class="text-xs text-saand-gray dark:text-slate-400 max-w-sm mx-auto">
            يمكنك تصفح مكتبة المقالات والضغط على رمز الحفظ للرجوع إليها متى شئت.
          </p>
          <router-link to="/articles" class="inline-block px-4 py-2 bg-saand-primary text-white text-xs font-bold rounded-xl mt-2">
            استكشاف المقالات
          </router-link>
        </div>
      </div>

      <!-- تبويب 2: سجل الاختبارات -->
      <div v-else-if="currentTab === 'quizzes'" class="space-y-4">
        <div v-if="completedQuizzes.length > 0" class="bg-white dark:bg-slate-900 rounded-2xl border border-saand-border dark:border-slate-800 overflow-hidden">
          <table class="w-full text-start text-xs">
            <thead class="bg-saand-bg dark:bg-slate-800 text-saand-gray dark:text-slate-300 font-bold border-b border-saand-border dark:border-slate-700">
              <tr>
                <th class="p-4">اسم الاختبار</th>
                <th class="p-4">الدرجة المكتسبة</th>
                <th class="p-4">النسبة المئوية</th>
                <th class="p-4">تاريخ الإكمال</th>
                <th class="p-4">إجراء</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-saand-border dark:divide-slate-800">
              <tr v-for="res in completedQuizzes" :key="res.id" class="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition">
                <td class="p-4 font-bold text-saand-dark dark:text-white">{{ res.quizTitle }}</td>
                <td class="p-4 font-mono font-bold">{{ res.score }} / {{ res.total }}</td>
                <td class="p-4">
                  <span
                    :class="[
                      'px-2.5 py-1 rounded-full text-[11px] font-bold',
                      res.percentage >= 80 ? 'bg-emerald-50 dark:bg-emerald-950/40 text-saand-green' : 'bg-amber-50 dark:bg-amber-950/40 text-saand-orange'
                    ]"
                  >
                    {{ res.percentage }}%
                  </span>
                </td>
                <td class="p-4 text-saand-gray dark:text-slate-400">{{ res.completedAt }}</td>
                <td class="p-4">
                  <router-link :to="`/quizzes/${res.quizId}`" class="text-saand-teal hover:underline font-bold">
                    إعادة الفحص
                  </router-link>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div v-else class="bg-white dark:bg-slate-900 rounded-2xl border border-saand-border dark:border-slate-800 p-12 text-center space-y-3">
          <div class="text-3xl">📝</div>
          <h3 class="text-base font-bold text-saand-dark dark:text-white">لم تقم بإجراء أي اختبارات حتى الآن</h3>
          <p class="text-xs text-saand-gray dark:text-slate-400">ابدأ الآن باختبار وعيك السيبراني واكسب شاراتك الأولى.</p>
          <router-link to="/quizzes" class="inline-block px-4 py-2 bg-saand-primary text-white text-xs font-bold rounded-xl mt-2">
            بدء أول اختبار
          </router-link>
        </div>
      </div>

      <!-- تبويب 3: شارات الإنجاز -->
      <div v-else-if="currentTab === 'badges'" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div
          v-for="badge in allBadges"
          :key="badge.id"
          :class="[
            'p-6 rounded-2xl border flex flex-col items-center text-center space-y-3 transition',
            badge.earned ? 'bg-white dark:bg-slate-900 border-saand-teal shadow-sm' : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 opacity-60'
          ]"
        >
          <div class="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl" :class="badge.earned ? 'bg-sky-50 dark:bg-slate-800' : 'bg-slate-200 dark:bg-slate-800'">
            {{ badge.icon }}
          </div>
          <div>
            <h4 class="text-sm font-bold text-saand-dark dark:text-white">{{ badge.title }}</h4>
            <p class="text-[11px] text-saand-gray dark:text-slate-400 mt-1 leading-relaxed">{{ badge.description }}</p>
          </div>
          <span
            :class="[
              'px-2.5 py-0.5 rounded-full text-[10px] font-bold mt-2',
              badge.earned ? 'bg-emerald-50 dark:bg-emerald-950/40 text-saand-green' : 'bg-slate-200 dark:bg-slate-800 text-slate-500'
            ]"
          >
            {{ badge.earned ? 'مكتسبة ✓' : 'قيد الانتظار' }}
          </span>
        </div>
      </div>

      <!-- ================= تبويب 4: تعديل البيانات الشخصية ================= -->
      <div v-else-if="currentTab === 'edit-profile'" class="max-w-2xl bg-white dark:bg-slate-900 rounded-3xl border border-saand-border dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-6">

        <div>
          <h3 class="text-lg font-bold text-saand-dark dark:text-white">تعديل معلومات الحساب</h3>
          <p class="text-xs text-saand-gray dark:text-slate-400 mt-1">قم بتحديث بياناتك الشخصية المعروضة على المنصة في أي وقت.</p>
        </div>

        <!-- رسالة نجاح الحفظ -->
        <div v-if="saveSuccessMessage" class="p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-saand-green text-saand-green text-xs rounded-xl font-bold flex items-center gap-2">
          <span>✓</span>
          <span>{{ saveSuccessMessage }}</span>
        </div>

        <!-- رسالة الخطأ إن وُجدت -->
        <div v-if="saveErrorMessage" class="p-3 bg-red-50 dark:bg-red-950/40 border border-saand-red text-saand-red text-xs rounded-xl font-bold flex items-center gap-2">
          <span>⚠️</span>
          <span>{{ saveErrorMessage }}</span>
        </div>

        <form @submit.prevent="handleUpdateProfile" class="space-y-4 text-xs">
          <div>
            <label class="block font-bold text-saand-dark dark:text-slate-300 mb-1.5">الاسم الكامل:</label>
            <input
              v-model="editForm.fullName"
              type="text"
              required
              class="w-full px-4 py-2.5 bg-saand-bg dark:bg-slate-800 text-saand-dark dark:text-slate-100 rounded-xl border border-saand-border dark:border-slate-700 focus:ring-2 focus:ring-saand-teal focus:outline-none"
            />
          </div>

          <div>
            <label class="block font-bold text-saand-dark dark:text-slate-300 mb-1.5">اسم المستخدم (Username):</label>
            <input
              v-model="editForm.username"
              type="text"
              required
              class="w-full px-4 py-2.5 bg-saand-bg dark:bg-slate-800 text-saand-dark dark:text-slate-100 rounded-xl border border-saand-border dark:border-slate-700 focus:ring-2 focus:ring-saand-teal focus:outline-none font-mono"
            />
          </div>

          <div>
            <label class="block font-bold text-saand-dark dark:text-slate-300 mb-1.5">البريد الإلكتروني:</label>
            <input
              v-model="editForm.email"
              type="email"
              required
              class="w-full px-4 py-2.5 bg-saand-bg dark:bg-slate-800 text-saand-dark dark:text-slate-100 rounded-xl border border-saand-border dark:border-slate-700 focus:ring-2 focus:ring-saand-teal focus:outline-none"
            />
          </div>

          <div>
            <label class="block font-bold text-saand-dark dark:text-slate-300 mb-1.5">كلمة المرور الجديدة (اتركها فارغة إذا لم ترد تغييرها):</label>
            <input
              v-model="editForm.newPassword"
              type="password"
              placeholder="••••••••"
              class="w-full px-4 py-2.5 bg-saand-bg dark:bg-slate-800 text-saand-dark dark:text-slate-100 rounded-xl border border-saand-border dark:border-slate-700 focus:ring-2 focus:ring-saand-teal focus:outline-none"
            />
          </div>

          <div class="pt-2 flex items-center justify-end">
            <button
              type="submit"
              class="px-6 py-2.5 bg-saand-teal hover:bg-[#12667d] text-white rounded-xl font-bold transition shadow-sm"
            >
              حفظ التعديلات
            </button>
          </div>
        </form>

      </div>

    </div>

  </div>
</template>

<script setup>
import { ref, reactive, computed, watch } from 'vue';
import { useAuthStore } from '../stores/auth';
import { useContentStore } from '../stores/content';
import ArticleCard from '../components/common/ArticleCard.vue';

const authStore = useAuthStore();
const contentStore = useContentStore();

const currentTab = ref('bookmarks');

// ================= نموذج تعديل البيانات =================
const editForm = reactive({
  fullName: authStore.user?.fullName || '',
  username: authStore.user?.username || '',
  email: authStore.user?.email || '',
  newPassword: ''
});

// مزامنة النموذج عند تغيير المستخدم
watch(() => authStore.user, (newVal) => {
  if (newVal) {
    editForm.fullName = newVal.fullName;
    editForm.username = newVal.username;
    editForm.email = newVal.email;
  }
}, { immediate: true });

const saveSuccessMessage = ref('');
const saveErrorMessage = ref('');

const handleUpdateProfile = () => {
  saveSuccessMessage.value = '';
  saveErrorMessage.value = '';

  if (!editForm.fullName || !editForm.username || !editForm.email) {
    saveErrorMessage.value = 'يرجى تعبئة كافة الحقول الأساسية.';
    return;
  }

  // التحقق من عدم تكرار البريد أو اسم المستخدم مع عضو آخر
  const isDuplicate = authStore.users.some(
    u => u.id !== authStore.user?.id &&
         (u.email.toLowerCase() === editForm.email.toLowerCase() ||
          u.username.toLowerCase() === editForm.username.toLowerCase())
  );

  if (isDuplicate) {
    saveErrorMessage.value = 'اسم المستخدم أو البريد الإلكتروني مسجل مسبقاً لعضو آخر.';
    return;
  }

  const updatedPayload = {
    fullName: editForm.fullName.trim(),
    username: editForm.username.trim(),
    email: editForm.email.trim()
  };

  if (editForm.newPassword) {
    if (editForm.newPassword.length < 6) {
      saveErrorMessage.value = 'كلمة المرور الجديدة يجب ألا تقل عن 6 خانات.';
      return;
    }
    updatedPayload.password = editForm.newPassword;
  }

  authStore.updateUserProfile(updatedPayload);
  editForm.newPassword = '';
  saveSuccessMessage.value = 'تم تحديث بياناتك بنجاح!';

  setTimeout(() => {
    saveSuccessMessage.value = '';
  }, 3500);
};

// ================= التعامل مع الصورة الشخصية =================
const handleAvatarUpload = (event) => {
  const file = event.target.files[0];
  if (!file) return;

  if (file.size > 1.5 * 1024 * 1024) {
    alert('حجم الصورة كبير جداً. يرجى اختيار صورة أقل من 1.5 ميجابايت.');
    return;
  }

  const reader = new FileReader();
  reader.onload = (e) => {
    const base64Image = e.target.result;
    authStore.updateUserProfile({ avatar: base64Image });
  };
  reader.readAsDataURL(file);
};

const removeAvatar = () => {
  if (confirm('هل تريد حذف صورتك الشخصية واستعادة الحرف الافتراضي؟')) {
    authStore.updateUserProfile({ avatar: null });
  }
};

const formattedDate = computed(() => {
  return authStore.user?.createdAt ? authStore.user.createdAt.split('T')[0] : 'اليوم';
});

const completedQuizzes = computed(() => authStore.completedQuizzes || []);

const averageScore = computed(() => {
  if (completedQuizzes.value.length === 0) return 0;
  const sum = completedQuizzes.value.reduce((acc, curr) => acc + (curr.percentage || 0), 0);
  return Math.round(sum / completedQuizzes.value.length);
});

const bookmarkedArticles = computed(() => {
  return contentStore.articles.filter(a => authStore.bookmarks.includes(a.id));
});

const allBadges = computed(() => [
  {
    id: 1,
    title: 'مستكشف الأمان',
    icon: '🧭',
    description: 'إكمال أول اختبار وعي سيبراني بنجاح على المنصة.',
    earned: completedQuizzes.value.length >= 1
  },
  {
    id: 2,
    title: 'واعٍ رقمياً',
    icon: '🛡️',
    description: 'تحقيق نسبة 80% فما فوق في أحد الاختبارات.',
    earned: completedQuizzes.value.some(q => q.percentage >= 80)
  },
  {
    id: 3,
    title: 'قارئ نشيط',
    icon: '📚',
    description: 'حفظ أكثر من مقالين في قائمتك المفضلة للمطالعة.',
    earned: authStore.bookmarks.length >= 2
  },
  {
    id: 4,
    title: 'حارس الحسابات',
    icon: '🔐',
    description: 'إتمام مراجعة أدلة الاستجابة وتأمين الحسابات.',
    earned: completedQuizzes.value.length >= 2
  }
]);
</script>
