<template>
  <div class="min-h-[85vh] flex items-center justify-center px-4 py-12">
    <div class="max-w-md w-full bg-white dark:bg-slate-900 rounded-3xl border border-saand-border dark:border-slate-800 p-8 shadow-sm space-y-6 transition-colors">

      <div class="text-center space-y-2">
        <h1 class="text-2xl font-black text-saand-dark dark:text-white">إنشاء حساب جديد</h1>
        <p class="text-xs text-saand-gray dark:text-slate-400">سجل حسابك لتتمكن من الوصول للمنصة وحفظ تقدمك</p>
      </div>

      <form @submit.prevent="handleRegister" class="space-y-3.5">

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
          <label class="block text-xs font-bold text-saand-dark dark:text-slate-300 mb-1">اسم المستخدم (Username):</label>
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

        <!-- حقل رقم الجوال الجديد -->
        <div>
          <label class="block text-xs font-bold text-saand-dark dark:text-slate-300 mb-1">رقم الجوال (لاستعادة كلمة المرور والتنبيهات):</label>
          <input
            v-model="form.phone"
            type="tel"
            required
            dir="ltr"
            placeholder="05XXXXXXXX أو +966..."
            class="w-full px-4 py-2.5 bg-saand-bg dark:bg-slate-800 text-saand-dark dark:text-slate-100 rounded-xl border border-saand-border dark:border-slate-700 text-xs focus:ring-2 focus:ring-saand-primary focus:outline-none font-mono"
          />
        </div>

        <!-- حقل كلمة المرور مع مؤشر القوة -->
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
            <button
              type="button"
              @click="showPassword = !showPassword"
              class="absolute inset-y-0 end-0 px-3 flex items-center text-saand-gray dark:text-slate-400 hover:text-saand-dark dark:hover:text-white"
            >
              <svg v-if="showPassword" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18" />
              </svg>
              <svg v-else class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            </button>
          </div>

          <!-- شريط القوة -->
          <div v-if="form.password" class="mt-2 space-y-1">
            <div class="grid grid-cols-4 gap-1 h-1.5">
              <div v-for="i in 4" :key="i" class="rounded-full" :class="getBarClass(i)"></div>
            </div>
          </div>
        </div>

        <div>
          <label class="block text-xs font-bold text-saand-dark dark:text-slate-300 mb-1">تأكيد كلمة المرور:</label>
          <input
            v-model="form.confirmPassword"
            type="password"
            required
            placeholder="أعد كتابة كلمة المرور"
            class="w-full px-4 py-2.5 bg-saand-bg dark:bg-slate-800 text-saand-dark dark:text-slate-100 rounded-xl border border-saand-border dark:border-slate-700 text-xs focus:ring-2 focus:ring-saand-primary focus:outline-none"
          />
        </div>

        <div class="flex items-center gap-2 pt-1">
          <input v-model="form.terms" type="checkbox" id="terms" required class="rounded text-saand-primary" />
          <label for="terms" class="text-[11px] text-saand-gray dark:text-slate-400">أوافق على شروط وسياسة استخدام منصة سند.</label>
        </div>

        <button
          type="submit"
          :disabled="isLoading"
          class="w-full py-3 bg-saand-teal hover:bg-[#12667d] text-white rounded-xl text-xs font-bold shadow transition disabled:opacity-50"
        >
          {{ isLoading ? 'جارِ إنشاء الحساب...' : 'إنشاء الحساب الآن' }}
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
  phone: '',
  password: '',
  confirmPassword: '',
  terms: false
});

const showPassword = ref(false);
const errorMessage = ref('');
const isLoading = ref(false);

const strengthScore = computed(() => {
  const p = form.password;
  if (!p) return 0;
  let s = 0;
  if (p.length >= 8) s++;
  if (/[0-9]/.test(p)) s++;
  if (/[a-z]/.test(p) && /[A-Z]/.test(p)) s++;
  if (/[^a-zA-Z0-9]/.test(p)) s++;
  return s;
});

const getBarClass = (idx) => {
  if (idx <= strengthScore.value) {
    if (strengthScore.value <= 1) return 'bg-saand-red';
    if (strengthScore.value === 2) return 'bg-saand-orange';
    if (strengthScore.value === 3) return 'bg-saand-primary';
    return 'bg-saand-green';
  }
  return 'bg-slate-200 dark:bg-slate-700';
};

const handleRegister = async () => {
  if (form.password !== form.confirmPassword) {
    errorMessage.value = 'كلمتا المرور غير متطابقتين.';
    return;
  }
  if (form.password.length < 6) {
    errorMessage.value = 'كلمة المرور يجب ألا تقل عن 6 خانات.';
    return;
  }

  isLoading.value = true;
  errorMessage.value = '';

  try {
    await authStore.register({
      fullName: form.fullName,
      username: form.username,
      email: form.email,
      phone: form.phone.trim(),
      password: form.password
    });
    router.push('/user/dashboard');
  } catch (err) {
    errorMessage.value = err.message || 'حدث خطأ أثناء إنشاء الحساب.';
  } finally {
    isLoading.value = false;
  }
};
</script>
