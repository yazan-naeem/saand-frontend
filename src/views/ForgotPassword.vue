<template>
  <div class="min-h-[80vh] flex items-center justify-center px-4 py-12">
    <div class="max-w-md w-full bg-white dark:bg-slate-900 rounded-3xl border border-saand-border dark:border-slate-800 p-8 shadow-sm space-y-6 transition-colors">

      <!-- الشعار والعنوان -->
      <div class="text-center space-y-2">
        <div class="w-12 h-12 bg-saand-teal text-white rounded-2xl mx-auto flex items-center justify-center font-black text-2xl shadow">
          📱
        </div>
        <h1 class="text-2xl font-black text-saand-dark dark:text-white">استعادة كلمة المرور</h1>
        <p class="text-xs text-saand-gray dark:text-slate-400">
          {{ step === 1 ? 'أدخل رقم جوالك المسجل لاستلام رمز التحقق الآمن' : 'أدخل الرمز وعيّن كلمة المرور الجديدة' }}
        </p>
      </div>

      <!-- رسالة النجاح -->
      <div v-if="successMessage" class="p-3.5 bg-emerald-50 dark:bg-emerald-950/40 border border-saand-green text-saand-green text-xs rounded-xl font-bold flex items-center gap-2">
        <span>✓</span>
        <span>{{ successMessage }}</span>
      </div>

      <!-- رسالة الخطأ -->
      <div v-if="errorMessage" class="p-3.5 bg-red-50 dark:bg-red-950/40 border border-saand-red text-saand-red dark:text-red-300 text-xs rounded-xl font-bold flex items-center gap-2">
        <span>⚠️</span>
        <span>{{ errorMessage }}</span>
      </div>

      <!-- تنبيه إظهار الرمز التجريبي التوضيحي -->
      <div v-if="demoOtp" class="p-3 bg-sky-50 dark:bg-slate-800 border border-saand-teal/30 rounded-xl text-xs space-y-1">
        <div class="font-bold text-saand-teal">رمز التحقق المستلم (SMS Demo):</div>
        <div class="text-lg font-mono font-black text-saand-dark dark:text-white tracking-widest text-center py-1 bg-white dark:bg-slate-900 rounded-lg border">
          {{ demoOtp }}
        </div>
      </div>

      <!-- ================= الخطوة 1: إدخال رقم الجوال ================= -->
      <form v-if="step === 1" @submit.prevent="handleRequestOtp" class="space-y-4 text-xs">
        <div>
          <label class="block font-bold text-saand-dark dark:text-slate-300 mb-1.5">رقم الجوال المسجل:</label>
          <input
            v-model="phone"
            type="tel"
            required
            dir="ltr"
            placeholder="05XXXXXXXX أو +966..."
            class="w-full px-4 py-3 bg-saand-bg dark:bg-slate-800 text-saand-dark dark:text-slate-100 rounded-xl border border-saand-border dark:border-slate-700 text-xs focus:ring-2 focus:ring-saand-teal focus:outline-none font-mono"
          />
        </div>

        <button
          type="submit"
          :disabled="isLoading"
          class="w-full py-3.5 bg-saand-teal hover:bg-[#12667d] text-white rounded-xl font-bold shadow transition disabled:opacity-50"
        >
          {{ isLoading ? 'جارِ التحقق وإرسال الرمز...' : 'إرسال رمز التحقق (OTP) 📲' }}
        </button>
      </form>

      <!-- ================= الخطوة 2: إدخال الرمز وكلمة المرور الجديدة ================= -->
      <form v-else @submit.prevent="handleResetPassword" class="space-y-4 text-xs">
        <div>
          <label class="block font-bold text-saand-dark dark:text-slate-300 mb-1.5">رمز التحقق المكون من 6 أرقام:</label>
          <input
            v-model="otpCode"
            type="text"
            required
            maxlength="6"
            placeholder="XXXXXX"
            class="w-full px-4 py-3 bg-saand-bg dark:bg-slate-800 text-saand-dark dark:text-slate-100 rounded-xl border border-saand-border dark:border-slate-700 text-center tracking-widest text-base font-mono font-bold focus:ring-2 focus:ring-saand-teal focus:outline-none"
          />
        </div>

        <div>
          <label class="block font-bold text-saand-dark dark:text-slate-300 mb-1.5">كلمة المرور الجديدة:</label>
          <input
            v-model="newPassword"
            type="password"
            required
            placeholder="6 خانات على الأقل"
            class="w-full px-4 py-3 bg-saand-bg dark:bg-slate-800 text-saand-dark dark:text-slate-100 rounded-xl border border-saand-border dark:border-slate-700 text-xs focus:ring-2 focus:ring-saand-teal focus:outline-none"
          />
        </div>

        <div>
          <label class="block font-bold text-saand-dark dark:text-slate-300 mb-1.5">تأكيد كلمة المرور الجديدة:</label>
          <input
            v-model="confirmPassword"
            type="password"
            required
            placeholder="أعد كتابة كلمة المرور"
            class="w-full px-4 py-3 bg-saand-bg dark:bg-slate-800 text-saand-dark dark:text-slate-100 rounded-xl border border-saand-border dark:border-slate-700 text-xs focus:ring-2 focus:ring-saand-teal focus:outline-none"
          />
        </div>

        <button
          type="submit"
          :disabled="isLoading"
          class="w-full py-3.5 bg-saand-green hover:bg-emerald-700 text-white rounded-xl font-bold shadow transition disabled:opacity-50"
        >
          {{ isLoading ? 'جارِ التحديث...' : 'تأكيد واستعادة كلمة المرور ✓' }}
        </button>

        <div class="text-center pt-1">
          <button type="button" @click="step = 1; demoOtp = ''" class="text-saand-gray hover:text-saand-dark dark:hover:text-white underline">
            تغيير رقم الجوال
          </button>
        </div>
      </form>

      <!-- روابط العودة -->
      <div class="text-center text-xs text-saand-gray dark:text-slate-400 pt-3 border-t border-saand-border dark:border-slate-800">
        تذكرت كلمة المرور؟
        <router-link to="/login" class="text-saand-teal font-bold hover:underline mr-1">العودة لتسجيل الدخول</router-link>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import api from '../services/api';

const router = useRouter();

const step = ref(1);
const phone = ref('');
const otpCode = ref('');
const newPassword = ref('');
const confirmPassword = ref('');
const demoOtp = ref('');

const isLoading = ref(false);
const errorMessage = ref('');
const successMessage = ref('');

// الخطوة 1: طلب رمز الـ OTP
const handleRequestOtp = async () => {
  isLoading.value = true;
  errorMessage.value = '';
  successMessage.value = '';

  try {
    const res = await api.post('/forgot-password', { phone: phone.value.trim() });

    if (res.data.status === 'error') {
      errorMessage.value = res.data.message;
      return;
    }

    successMessage.value = res.data.message;
    demoOtp.value = res.data.demoOtp || '';
    step.value = 2;
  } catch (err) {
    errorMessage.value = err.response?.data?.message || 'تعذر إرسال الرمز.';
  } finally {
    isLoading.value = false;
  }
};

// الخطوة 2: تأكيد الرمز وتعيين كلمة المرور
const handleResetPassword = async () => {
  if (newPassword.value !== confirmPassword.value) {
    errorMessage.value = 'كلمتا المرور غير متطابقتين.';
    return;
  }

  if (newPassword.value.length < 6) {
    errorMessage.value = 'كلمة المرور يجب ألا تقل عن 6 خانات.';
    return;
  }

  isLoading.value = true;
  errorMessage.value = '';
  successMessage.value = '';

  try {
    const res = await api.post('/reset-password', {
      phone: phone.value.trim(),
      code: otpCode.value.trim(),
      password: newPassword.value
    });

    if (res.data.status === 'error') {
      errorMessage.value = res.data.message;
      return;
    }

    alert('تم تغيير كلمة المرور بنجاح! سيتم توجيهك لصفحة تسجيل الدخول.');
    router.push('/login');
  } catch (err) {
    errorMessage.value = err.response?.data?.message || 'فشل تعيين كلمة المرور.';
  } finally {
    isLoading.value = false;
  }
};
</script>
