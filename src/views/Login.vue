<template>
  <div class="min-h-[80vh] flex items-center justify-center px-4 py-12">
    <div class="max-w-md w-full bg-white dark:bg-slate-900 rounded-3xl border border-saand-border dark:border-slate-800 p-8 shadow-sm space-y-6 transition-colors">

      <div class="text-center space-y-2">
        <div class="w-12 h-12 bg-saand-primary dark:bg-saand-teal text-white rounded-2xl mx-auto flex items-center justify-center font-black text-2xl shadow">
          س
        </div>
        <h1 class="text-2xl font-black text-saand-dark dark:text-white">تسجيل الدخول</h1>
        <p class="text-xs text-saand-gray dark:text-slate-400">أدخل بيانات حسابك المسجل لمتابعة نشاطك</p>
      </div>

      <form @submit.prevent="handleSubmit" class="space-y-4">

        <!-- رسالة الخطأ -->
        <div v-if="errorMessage" class="p-3.5 bg-red-50 dark:bg-red-950/40 border border-saand-red text-saand-red dark:text-red-300 text-xs rounded-xl font-bold leading-relaxed flex items-start gap-2">
          <span class="text-sm">⚠️</span>
          <span>{{ errorMessage }}</span>
        </div>

        <div>
          <label class="block text-xs font-bold text-saand-dark dark:text-slate-300 mb-1.5">البريد الإلكتروني أو اسم المستخدم:</label>
          <input
            v-model="email"
            type="text"
            required
            placeholder="user@example.com"
            class="w-full px-4 py-3 bg-saand-bg dark:bg-slate-800 text-saand-dark dark:text-slate-100 rounded-xl border border-saand-border dark:border-slate-700 text-xs focus:ring-2 focus:ring-saand-primary focus:outline-none transition"
          />
        </div>

        <!-- حقل كلمة المرور مع زر إظهار وإخفاء -->
        <div>
          <label class="block text-xs font-bold text-saand-dark dark:text-slate-300 mb-1.5">كلمة المرور:</label>
          <div class="relative">
            <input
              v-model="password"
              :type="showPassword ? 'text' : 'password'"
              required
              placeholder="••••••••"
              class="w-full px-4 py-3 bg-saand-bg dark:bg-slate-800 text-saand-dark dark:text-slate-100 rounded-xl border border-saand-border dark:border-slate-700 text-xs focus:ring-2 focus:ring-saand-primary focus:outline-none transition pe-10"
            />
            <button
              type="button"
              @click="showPassword = !showPassword"
              class="absolute inset-y-0 end-0 px-3 flex items-center text-saand-gray dark:text-slate-400 hover:text-saand-dark dark:hover:text-white"
              title="إظهار/إخفاء كلمة المرور"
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
        </div>

        <button
          type="submit"
          :disabled="loading"
          class="w-full py-3.5 bg-saand-primary hover:bg-saand-dark dark:bg-saand-teal dark:hover:bg-[#12667d] text-white rounded-xl text-xs font-bold shadow transition disabled:opacity-50"
        >
          {{ loading ? 'جارِ التحقق وتوجيهك...' : 'دخول إلى المنصة' }}
        </button>
      </form>

      <!-- أدوار تجريبية سريعة -->
      <div class="pt-4 border-t border-saand-border dark:border-slate-800 space-y-2">
        <span class="text-[11px] font-bold text-saand-gray dark:text-slate-400 block text-center">أو اختر أحد الحسابات المسجلة للتجربة:</span>
        <div class="grid grid-cols-3 gap-2">
          <button
            type="button"
            @click="quickFill('admin@saand.org')"
            class="p-2 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg text-[11px] font-bold border border-slate-200 dark:border-slate-700 text-saand-dark dark:text-slate-200 transition"
          >
            مدير (Admin)
          </button>
          <button
            type="button"
            @click="quickFill('mod@saand.org')"
            class="p-2 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg text-[11px] font-bold border border-slate-200 dark:border-slate-700 text-saand-dark dark:text-slate-200 transition"
          >
            مشرف (Mod)
          </button>
          <button
            type="button"
            @click="quickFill('user@saand.org')"
            class="p-2 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg text-[11px] font-bold border border-slate-200 dark:border-slate-700 text-saand-dark dark:text-slate-200 transition"
          >
            مستخدم عادي
          </button>
        </div>
      </div>

      <div class="text-center text-xs text-saand-gray dark:text-slate-400">
        ليس لديك حساب بعد؟
        <router-link to="/register" class="text-saand-teal font-bold hover:underline mr-1">إنشاء حساب جديد الآن</router-link>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';

const router = useRouter();
const authStore = useAuthStore();

const email = ref('');
const password = ref('');
const showPassword = ref(false);
const errorMessage = ref('');
const loading = ref(false);

const quickFill = (userEmail) => {
  email.value = userEmail;
  password.value = 'Demo12345';
  errorMessage.value = '';
};

// الدالة أصبحت الآن متزامنة تماماً (async/await)
const handleSubmit = async () => {
  if (!email.value || !password.value) {
    errorMessage.value = 'يرجى تعبئة كافة الحقول المطلوبة.';
    return;
  }

  loading.value = true;
  errorMessage.value = '';

  try {
    // ننتظر حتى يرد السيرفر بالتوكن ويحدث الـ Store
    const loggedUser = await authStore.login({
      email: email.value,
      password: password.value
    });

    // التوجيه الفوري والمباشر بنقرة واحدة
    if (loggedUser.role === 'admin') {
      await router.push('/admin');
    } else {
      await router.push('/user/dashboard');
    }
  } catch (err) {
    errorMessage.value = err.message || 'تعذر تسجيل الدخول. تأكد من صحة البيانات.';
  } finally {
    loading.value = false;
  }
};
</script>
