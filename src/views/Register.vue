<template>
  <div class="min-h-[85vh] flex items-center justify-center px-4 py-12">
    <div class="max-w-md w-full bg-white dark:bg-slate-900 rounded-3xl border border-saand-border dark:border-slate-800 p-8 shadow-sm space-y-6 transition-colors">

      <div class="text-center space-y-2">
        <h1 class="text-2xl font-black text-saand-dark dark:text-white">إنشاء حساب جديد</h1>
        <p class="text-xs text-saand-gray dark:text-slate-400">سجل حسابك لتتمكن من تسجيل الدخول وحفظ تقدمك</p>
      </div>

      <form @submit.prevent="handleRegister" class="space-y-4">

        <div v-if="errorMessage" class="p-3 bg-red-50 dark:bg-red-950/40 border border-saand-red text-saand-red dark:text-red-300 text-xs rounded-xl font-bold flex items-center gap-2">
          <span>⚠️</span>
          <span>{{ errorMessage }}</span>
        </div>

        <div>
          <label class="block text-xs font-bold text-saand-dark dark:text-slate-300 mb-1">الاسم الكامل:</label>
          <input
            v-model="form.fullName"
            type="text"
            required
            placeholder="مثال: عبدالله الشمري"
            class="w-full px-4 py-2.5 bg-saand-bg dark:bg-slate-800 text-saand-dark dark:text-slate-100 rounded-xl border border-saand-border dark:border-slate-700 text-xs focus:ring-2 focus:ring-saand-primary focus:outline-none"
          />
        </div>

        <div>
          <label class="block text-xs font-bold text-saand-dark dark:text-slate-300 mb-1">اسم المستخدم:</label>
          <input
            v-model="form.username"
            type="text"
            required
            placeholder="abdullah_s"
            class="w-full px-4 py-2.5 bg-saand-bg dark:bg-slate-800 text-saand-dark dark:text-slate-100 rounded-xl border border-saand-border dark:border-slate-700 text-xs focus:ring-2 focus:ring-saand-primary focus:outline-none font-mono"
          />
        </div>

        <div>
          <label class="block text-xs font-bold text-saand-dark dark:text-slate-300 mb-1">البريد الإلكتروني:</label>
          <input
            v-model="form.email"
            type="email"
            required
            placeholder="user@example.com"
            class="w-full px-4 py-2.5 bg-saand-bg dark:bg-slate-800 text-saand-dark dark:text-slate-100 rounded-xl border border-saand-border dark:border-slate-700 text-xs focus:ring-2 focus:ring-saand-primary focus:outline-none"
          />
        </div>

        <!-- حقل كلمة المرور مع زر الإظهار/الإخفاء ومؤشر القوة -->
        <div>
          <label class="block text-xs font-bold text-saand-dark dark:text-slate-300 mb-1">كلمة المرور:</label>
          <div class="relative">
            <input
              v-model="form.password"
              :type="showPassword ? 'text' : 'password'"
              required
              placeholder="6 خانات على الأقل"
              class="w-full px-4 py-2.5 bg-saand-bg dark:bg-slate-800 text-saand-dark dark:text-slate-100 rounded-xl border border-saand-border dark:border-slate-700 text-xs focus:ring-2 focus:ring-saand-primary focus:outline-none pe-10"
            />
            <!-- زر إظهار وإخفاء كلمة المرور -->
            <button
              type="button"
              @click="showPassword = !showPassword"
              class="absolute inset-y-0 end-0 px-3 flex items-center text-saand-gray dark:text-slate-400 hover:text-saand-dark dark:hover:text-white"
              title="إظهار/إخفاء كلمة المرور"
            >
              <!-- أيقونة إخفاء -->
              <svg v-if="showPassword" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18" />
              </svg>
              <!-- أيقونة إظهار -->
              <svg v-else class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            </button>
          </div>

          <!-- شريط مؤشر قوة كلمة المرور التفاعلي -->
          <div v-if="form.password" class="mt-2 space-y-1.5">
            <div class="grid grid-cols-4 gap-1.5 h-1.5">
              <div
                v-for="index in 4"
                :key="index"
                class="rounded-full transition-all duration-300"
                :class="getStrengthBarClass(index)"
              ></div>
            </div>
            <div class="flex items-center justify-between text-[10px]">
              <span class="text-saand-gray dark:text-slate-400">مستوى الأمان:</span>
              <span :class="strengthTextClass" class="font-bold">{{ strengthLabel }}</span>
            </div>
          </div>
        </div>

        <!-- حقل تأكيد كلمة المرور -->
        <div>
          <label class="block text-xs font-bold text-saand-dark dark:text-slate-300 mb-1">تأكيد كلمة المرور:</label>
          <div class="relative">
            <input
              v-model="form.confirmPassword"
              :type="showConfirmPassword ? 'text' : 'password'"
              required
              placeholder="أعد كتابة كلمة المرور"
              class="w-full px-4 py-2.5 bg-saand-bg dark:bg-slate-800 text-saand-dark dark:text-slate-100 rounded-xl border border-saand-border dark:border-slate-700 text-xs focus:ring-2 focus:ring-saand-primary focus:outline-none pe-10"
            />
            <button
              type="button"
              @click="showConfirmPassword = !showConfirmPassword"
              class="absolute inset-y-0 end-0 px-3 flex items-center text-saand-gray dark:text-slate-400 hover:text-saand-dark dark:hover:text-white"
            >
              <svg v-if="showConfirmPassword" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18" />
              </svg>
              <svg v-else class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            </button>
          </div>
        </div>

        <div class="flex items-center gap-2 pt-1">
          <input v-model="form.terms" type="checkbox" id="terms" required class="rounded text-saand-primary" />
          <label for="terms" class="text-[11px] text-saand-gray dark:text-slate-400">أوافق على الشروط وسياسة الاستخدام التوعوية لمنصة سند.</label>
        </div>

        <button
          type="submit"
          class="w-full py-3.5 bg-saand-teal hover:bg-[#12667d] text-white rounded-xl text-xs font-bold shadow transition"
        >
          إنشاء الحساب الآن
        </button>
      </form>

      <div class="text-center text-xs text-saand-gray dark:text-slate-400">
        لديك حساب بالفعل؟
        <router-link to="/login" class="text-saand-primary dark:text-saand-teal font-bold hover:underline mr-1">تسجيل الدخول</router-link>
      </div>

    </div>
  </div>
</template>

<script setup>
import { reactive, ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';

const router = useRouter();
const authStore = useAuthStore();

const form = reactive({
  fullName: '',
  username: '',
  email: '',
  password: '',
  confirmPassword: '',
  terms: false
});

const showPassword = ref(false);
const showConfirmPassword = ref(false);
const errorMessage = ref('');

// خوارزمية قياس قوة كلمة المرور
const strengthScore = computed(() => {
  const pwd = form.password;
  if (!pwd) return 0;
  let score = 0;
  if (pwd.length >= 8) score++;
  if (/[0-9]/.test(pwd)) score++;
  if (/[a-z]/.test(pwd) && /[A-Z]/.test(pwd)) score++;
  if (/[^a-zA-Z0-9]/.test(pwd)) score++;
  return score;
});

const strengthLabel = computed(() => {
  switch (strengthScore.value) {
    case 1: return 'ضعيفة جداً';
    case 2: return 'مقبولة';
    case 3: return 'جيدة';
    case 4: return 'قوية وآمنة جداً 🛡️';
    default: return 'قصيرة جداً';
  }
});

const strengthTextClass = computed(() => {
  switch (strengthScore.value) {
    case 1: return 'text-saand-red';
    case 2: return 'text-saand-orange';
    case 3: return 'text-saand-primary dark:text-sky-400';
    case 4: return 'text-saand-green';
    default: return 'text-saand-gray';
  }
});

const getStrengthBarClass = (index) => {
  if (index <= strengthScore.value) {
    switch (strengthScore.value) {
      case 1: return 'bg-saand-red';
      case 2: return 'bg-saand-orange';
      case 3: return 'bg-saand-primary dark:bg-sky-400';
      case 4: return 'bg-saand-green';
    }
  }
  return 'bg-slate-200 dark:bg-slate-800';
};

const handleRegister = () => {
  if (form.password !== form.confirmPassword) {
    errorMessage.value = 'كلمتا المرور غير متطابقتين.';
    return;
  }
  if (form.password.length < 6) {
    errorMessage.value = 'كلمة المرور يجب ألا تقل عن 6 خانات.';
    return;
  }

  try {
    authStore.register({
      fullName: form.fullName,
      username: form.username,
      email: form.email,
      password: form.password
    });
    router.push('/user/dashboard');
  } catch (err) {
    errorMessage.value = err.message || 'حدث خطأ أثناء إنشاء الحساب.';
  }
};
</script>
