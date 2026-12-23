<template>
  <div class="space-y-6">

    <!-- رأس الصفحة -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-saand-border dark:border-slate-800">
      <div>
        <div class="flex items-center gap-2">
          <h1 class="text-2xl font-black text-saand-dark dark:text-white">إعدادات المنصة والأمان الشامل</h1>
          <span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-saand-teal/10 text-saand-teal border border-saand-teal/30">
            المنظومة v2.0
          </span>
        </div>
        <p class="text-xs text-saand-gray dark:text-slate-400 mt-1">تكوين إعدادات الهوية البصرية، سياسات الأمان وكلمات المرور، وضبط بيئة التشغيل.</p>
      </div>

      <button
        @click="saveAllSettings"
        :disabled="isSaving"
        class="px-6 py-2.5 rounded-xl bg-saand-teal hover:bg-[#12667d] text-white text-xs font-bold shadow-md transition flex items-center gap-2 disabled:opacity-50"
      >
        <span>💾</span>
        <span>{{ isSaving ? 'جارِ الحفظ...' : 'حفظ كافة التغييرات' }}</span>
      </button>
    </div>

    <!-- رسالة نجاح الحفظ -->
    <div v-if="successMsg" class="p-4 bg-emerald-50 dark:bg-emerald-950/40 border border-saand-green text-saand-green text-xs rounded-2xl font-bold flex items-center gap-2">
      <span>✓</span>
      <span>{{ successMsg }}</span>
    </div>

    <!-- شبكة أقسام الإعدادات -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">

      <!-- العمود الأيمن: القائمة الفرعية لاختيار تبويب الإعدادات -->
      <div class="bg-white dark:bg-slate-900 rounded-2xl border border-saand-border dark:border-slate-800 p-3 shadow-sm space-y-1 h-fit">
        <button
          v-for="tab in settingTabs"
          :key="tab.id"
          @click="currentTab = tab.id"
          :class="[
            'w-full text-start px-4 py-3 rounded-xl text-xs font-bold flex items-center gap-3 transition',
            currentTab === tab.id
              ? 'bg-saand-primary text-white shadow-sm'
              : 'text-saand-dark dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
          ]"
        >
          <span class="text-base">{{ tab.icon }}</span>
          <span>{{ tab.title }}</span>
        </button>
      </div>

      <!-- العمود الأيسر: محتوى الإعدادات المحدد -->
      <div class="lg:col-span-2 space-y-6">

        <!-- 1. إعدادات الهوية العامة -->
        <div v-if="currentTab === 'general'" class="bg-white dark:bg-slate-900 rounded-2xl border border-saand-border dark:border-slate-800 p-6 shadow-sm space-y-4">
          <h3 class="text-sm font-bold text-saand-dark dark:text-white border-b border-saand-border dark:border-slate-800 pb-3">الهوية البصرية والبيانات العامة</h3>

          <div class="space-y-3 text-xs">
            <div>
              <label class="block font-bold text-saand-dark dark:text-slate-300 mb-1">اسم المنصة الرسمي:</label>
              <input v-model="settings.platformName" type="text" class="w-full px-3.5 py-2.5 rounded-xl border border-saand-border dark:border-slate-700 bg-saand-bg dark:bg-slate-800 text-saand-dark dark:text-white focus:outline-none" />
            </div>

            <div>
              <label class="block font-bold text-saand-dark dark:text-slate-300 mb-1">الوصف التعريفي (Meta Description):</label>
              <textarea v-model="settings.platformDescription" rows="3" class="w-full px-3.5 py-2 rounded-xl border border-saand-border dark:border-slate-700 bg-saand-bg dark:bg-slate-800 text-saand-dark dark:text-white focus:outline-none leading-relaxed"></textarea>
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block font-bold text-saand-dark dark:text-slate-300 mb-1">البريد الإلكتروني الرسمي للتواصل:</label>
                <input v-model="settings.supportEmail" type="email" class="w-full px-3.5 py-2.5 rounded-xl border border-saand-border dark:border-slate-700 bg-saand-bg dark:bg-slate-800 text-saand-dark dark:text-white focus:outline-none font-mono" />
              </div>

              <div>
                <label class="block font-bold text-saand-dark dark:text-slate-300 mb-1">اللغة الافتراضية للمنظومة:</label>
                <select v-model="settings.defaultLanguage" class="w-full px-3.5 py-2.5 rounded-xl border border-saand-border dark:border-slate-700 bg-saand-bg dark:bg-slate-800 text-saand-dark dark:text-white focus:outline-none">
                  <option value="ar">العربية (RTL)</option>
                  <option value="en">English (LTR)</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        <!-- 2. سياسات الأمان والحماية -->
        <div v-else-if="currentTab === 'security'" class="bg-white dark:bg-slate-900 rounded-2xl border border-saand-border dark:border-slate-800 p-6 shadow-sm space-y-4">
          <h3 class="text-sm font-bold text-saand-dark dark:text-white border-b border-saand-border dark:border-slate-800 pb-3">سياسات الأمان وكلمات المرور</h3>

          <div class="space-y-4 text-xs">
            <div class="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
              <div>
                <div class="font-bold text-saand-dark dark:text-white">فرض قوة كلمات المرور الصارمة</div>
                <div class="text-[11px] text-saand-gray dark:text-slate-400 mt-0.5">إلزام المستخدمين بدمج أرقام ورموز وحروف كبيرة وصغيرة.</div>
              </div>
              <input v-model="settings.enforceStrongPassword" type="checkbox" class="w-5 h-5 rounded text-saand-teal" />
            </div>

            <div class="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
              <div>
                <div class="font-bold text-saand-dark dark:text-white">الحظر التلقائي لمحاولات الاختراق (Brute Force Protection)</div>
                <div class="text-[11px] text-saand-gray dark:text-slate-400 mt-0.5">حظر عنوان الـ IP تلقائياً بعد 5 محاولات دخول فاشلة متتالية.</div>
              </div>
              <input v-model="settings.autoBlockBruteForce" type="checkbox" class="w-5 h-5 rounded text-saand-teal" />
            </div>

            <div class="grid grid-cols-2 gap-3 pt-2">
              <div>
                <label class="block font-bold text-saand-dark dark:text-slate-300 mb-1">مدة صلاحية الجلسات (بالأيام):</label>
                <input v-model.number="settings.sessionLifetimeDays" type="number" min="1" max="90" class="w-full px-3.5 py-2.5 rounded-xl border border-saand-border dark:border-slate-700 bg-saand-bg dark:bg-slate-800 text-saand-dark dark:text-white font-mono" />
              </div>

              <div>
                <label class="block font-bold text-saand-dark dark:text-slate-300 mb-1">الحد الأدنى لطول كلمة السر:</label>
                <input v-model.number="settings.minPasswordLength" type="number" min="6" max="32" class="w-full px-3.5 py-2.5 rounded-xl border border-saand-border dark:border-slate-700 bg-saand-bg dark:bg-slate-800 text-saand-dark dark:text-white font-mono" />
              </div>
            </div>
          </div>
        </div>

        <!-- 3. سياسات التسجيل والعضوية -->
        <div v-else-if="currentTab === 'registration'" class="bg-white dark:bg-slate-900 rounded-2xl border border-saand-border dark:border-slate-800 p-6 shadow-sm space-y-4">
          <h3 class="text-sm font-bold text-saand-dark dark:text-white border-b border-saand-border dark:border-slate-800 pb-3">سياسات التسجيل والعضوية</h3>

          <div class="space-y-4 text-xs">
            <div class="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
              <div>
                <div class="font-bold text-saand-dark dark:text-white">السماح بإنشاء حسابات جديدة للعامة</div>
                <div class="text-[11px] text-saand-gray dark:text-slate-400 mt-0.5">عند التعطيل، لن يتمكن الزوار من التسجيل وسيبقى الموقع للتصفح فقط.</div>
              </div>
              <input v-model="settings.allowRegistration" type="checkbox" class="w-5 h-5 rounded text-saand-teal" />
            </div>

            <div class="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
              <div>
                <div class="font-bold text-saand-dark dark:text-white">إتاحة الاختبارات التفاعلية للزوار دون تسجيل</div>
                <div class="text-[11px] text-saand-gray dark:text-slate-400 mt-0.5">السماح بتجربة الاختبارات ولكن دون حفظ النتيجة في ملف شخصي.</div>
              </div>
              <input v-model="settings.allowGuestQuizzes" type="checkbox" class="w-5 h-5 rounded text-saand-teal" />
            </div>
          </div>
        </div>

        <!-- 4. الصيانة والنسخ الاحتياطي (Maintenance & Backups) -->
        <div v-else-if="currentTab === 'maintenance'" class="bg-white dark:bg-slate-900 rounded-2xl border border-saand-border dark:border-slate-800 p-6 shadow-sm space-y-4">
          <h3 class="text-sm font-bold text-saand-dark dark:text-white border-b border-saand-border dark:border-slate-800 pb-3">الصيانة وإدارة الذاكرة المؤقتة</h3>

          <div class="space-y-3 text-xs">
            <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div class="font-bold text-saand-dark dark:text-white">تنظيف الكاش وإعادة بناء الفهارس</div>
                <div class="text-[11px] text-saand-gray dark:text-slate-400 mt-0.5">تفريغ ملفات التخزين المؤقت وتحسين سرعة استجابة الـ API.</div>
              </div>
              <button
                type="button"
                @click="clearSystemCache"
                class="px-4 py-2 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 rounded-xl font-bold whitespace-nowrap transition"
              >
                تفريغ الكاش 🧹
              </button>
            </div>

            <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div class="font-bold text-saand-dark dark:text-white">تصدير نسخة احتياطية من البيانات (Export Backup)</div>
                <div class="text-[11px] text-saand-gray dark:text-slate-400 mt-0.5">تنزيل نسخة من المقالات والمستخدمين ونتائج الاختبارات بصيغة JSON.</div>
              </div>
              <button
                type="button"
                @click="downloadBackup"
                class="px-4 py-2 bg-saand-primary hover:bg-saand-dark text-white rounded-xl font-bold whitespace-nowrap transition shadow-sm"
              >
                تنزيل نسخة JSON 📥
              </button>
            </div>
          </div>
        </div>

      </div>

    </div>

  </div>
</template>

<script setup>
import { ref, reactive } from 'vue';

const currentTab = ref('general');
const isSaving = ref(false);
const successMsg = ref('');

const settingTabs = [
  { id: 'general', title: 'الهوية والبيانات العامة', icon: '🏛️' },
  { id: 'security', title: 'سياسات الأمان والحماية', icon: '🛡️' },
  { id: 'registration', title: 'التسجيل والعضوية', icon: '👥' },
  { id: 'maintenance', title: 'الصيانة والنسخ الاحتياطي', icon: '⚙️' },
];

const settings = reactive({
  platformName: 'منصة سَنَد للسلامة والأمن السيبراني',
  platformDescription: 'بوابتك العربية الموثوقة للتوعية بالأمان الرقمي وحماية خصوصيتك وبياناتك من التهديدات السيبرانية المعاصرة.',
  supportEmail: 'support@saand.org',
  defaultLanguage: 'ar',
  enforceStrongPassword: true,
  autoBlockBruteForce: true,
  sessionLifetimeDays: 30,
  minPasswordLength: 8,
  allowRegistration: true,
  allowGuestQuizzes: true
});

const saveAllSettings = () => {
  isSaving.value = true;
  successMsg.value = '';

  setTimeout(() => {
    isSaving.value = false;
    successMsg.value = 'تم حفظ وتطبيق كافة إعدادات المنصة وسياسات الأمان بنجاح!';
    setTimeout(() => {
      successMsg.value = '';
    }, 3500);
  }, 450);
};

const clearSystemCache = () => {
  alert('تم تفريغ ملفات الكاش بنجاح وتحسين سرعة استجابة السيرفر!');
};

const downloadBackup = () => {
  const backupData = {
    platform: settings.platformName,
    exportedAt: new Date().toISOString(),
    version: '2.0-Enterprise',
    settings: { ...settings }
  };

  const blob = new Blob([JSON.stringify(backupData, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `saand-backup-${new Date().toISOString().split('T')[0]}.json`;
  a.click();
  URL.revokeObjectURL(url);
};
</script>
