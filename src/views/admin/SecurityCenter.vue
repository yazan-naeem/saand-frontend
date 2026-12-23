<template>
  <div class="space-y-6">

    <!-- رأس مركز الأمن -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-saand-border dark:border-slate-800">
      <div>
        <div class="flex items-center gap-2">
          <h1 class="text-2xl font-black text-saand-dark dark:text-white">مركز الأمن والحماية السيبراني</h1>
          <span class="flex h-2.5 w-2.5 relative">
            <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span class="relative inline-flex rounded-full h-2.5 w-2.5 bg-saand-green"></span>
          </span>
        </div>
        <p class="text-xs text-saand-gray dark:text-slate-400 mt-1">مراقبة الجلسات المشفرة، كشف محاولات الدخول غير المصرح بها، وسجل تدقيق المسؤولين.</p>
      </div>

      <div class="flex items-center gap-3">
        <button
          @click="loadSecurityData"
          class="p-2.5 rounded-xl border border-saand-border dark:border-slate-700 bg-white dark:bg-slate-800 text-saand-dark dark:text-slate-200 text-xs font-bold hover:bg-slate-50 transition"
          title="تحديث رصد الأمان"
        >
          🔄 تحديث فوري
        </button>

        <button
          @click="openBlockIpModal"
          class="px-4 py-2.5 rounded-xl bg-saand-red hover:bg-red-700 text-white text-xs font-bold shadow-md transition flex items-center gap-1.5"
        >
          <span>⛔</span>
          <span>حظر عنوان IP مشبوه</span>
        </button>
      </div>
    </div>

    <!-- بطاقات المؤشرات الأمنية الحية -->
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
      <div class="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-saand-border dark:border-slate-800 shadow-sm">
        <div class="text-xs text-saand-gray dark:text-slate-400 font-bold">محاولات الدخول الفاشلة</div>
        <div class="text-3xl font-black text-saand-red mt-2">{{ overview.failedLogins }}</div>
        <div class="text-[11px] text-saand-red mt-1">● رصد اشتباه اختراق</div>
      </div>

      <div class="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-saand-border dark:border-slate-800 shadow-sm">
        <div class="text-xs text-saand-gray dark:text-slate-400 font-bold">الجلسات المشفرة النشطة</div>
        <div class="text-3xl font-black text-saand-teal mt-2">{{ overview.activeSessions }}</div>
        <div class="text-[11px] text-saand-teal mt-1">توكنات Sanctum المعتمدة</div>
      </div>

      <div class="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-saand-border dark:border-slate-800 shadow-sm">
        <div class="text-xs text-saand-gray dark:text-slate-400 font-bold">عمليات المسؤولين الموثقة</div>
        <div class="text-3xl font-black text-saand-primary dark:text-sky-400 mt-2">{{ overview.auditLogsCount }}</div>
        <div class="text-[11px] text-saand-green mt-1">سجل تدقيق Audit Log غير قابل للمسح</div>
      </div>

      <div class="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-saand-border dark:border-slate-800 shadow-sm">
        <div class="text-xs text-saand-gray dark:text-slate-400 font-bold">عناوين IP المحظورة</div>
        <div class="text-3xl font-black text-saand-orange mt-2">{{ overview.blockedIpsCount }}</div>
        <div class="text-[11px] text-slate-400 mt-1">ممنوعة من استخدام المنظومة</div>
      </div>
    </div>

    <!-- تبويبات أقسام مركز الأمن -->
    <div class="flex items-center gap-2 border-b border-saand-border dark:border-slate-800 pb-3 text-xs overflow-x-auto">
      <button
        @click="activeSecurityTab = 'logins'"
        :class="['px-4 py-2 rounded-xl font-bold transition flex items-center gap-2 whitespace-nowrap', activeSecurityTab === 'logins' ? 'bg-saand-primary text-white shadow' : 'text-saand-gray dark:text-slate-400 hover:text-saand-dark dark:hover:text-white']"
      >
        <span>🚪 سجل محاولات الدخول (Login Monitor)</span>
        <span class="px-2 py-0.5 rounded-full text-[10px] bg-white/20">{{ loginLogs.length }}</span>
      </button>

      <button
        @click="activeSecurityTab = 'sessions'"
        :class="['px-4 py-2 rounded-xl font-bold transition flex items-center gap-2 whitespace-nowrap', activeSecurityTab === 'sessions' ? 'bg-saand-primary text-white shadow' : 'text-saand-gray dark:text-slate-400 hover:text-saand-dark dark:hover:text-white']"
      >
        <span>💻 الجلسات والأجهزة النشطة</span>
        <span class="px-2 py-0.5 rounded-full text-[10px] bg-white/20">{{ activeSessionsList.length }}</span>
      </button>

      <button
        @click="activeSecurityTab = 'audit'"
        :class="['px-4 py-2 rounded-xl font-bold transition flex items-center gap-2 whitespace-nowrap', activeSecurityTab === 'audit' ? 'bg-saand-primary text-white shadow' : 'text-saand-gray dark:text-slate-400 hover:text-saand-dark dark:hover:text-white']"
      >
        <span>📜 سجل تدقيق المسؤولين (Audit Trail)</span>
      </button>

      <button
        @click="activeSecurityTab = 'blocked'"
        :class="['px-4 py-2 rounded-xl font-bold transition flex items-center gap-2 whitespace-nowrap', activeSecurityTab === 'blocked' ? 'bg-saand-primary text-white shadow' : 'text-saand-gray dark:text-slate-400 hover:text-saand-dark dark:hover:text-white']"
      >
        <span>⛔ العناوين المحظورة (Blocked IPs)</span>
        <span class="px-2 py-0.5 rounded-full text-[10px] bg-white/20">{{ blockedIpsList.length }}</span>
      </button>
    </div>

    <!-- ================= 1. سجل محاولات الدخول ================= -->
    <div v-if="activeSecurityTab === 'logins'" class="bg-white dark:bg-slate-900 rounded-2xl border border-saand-border dark:border-slate-800 overflow-hidden shadow-sm">
      <div class="overflow-x-auto">
        <table class="w-full text-start text-xs">
          <thead class="bg-saand-bg dark:bg-slate-800 text-saand-gray dark:text-slate-300 font-bold border-b border-saand-border dark:border-slate-700">
            <tr>
              <th class="p-4">حالة المحاولة</th>
              <th class="p-4">البريد الإلكتروني المدخل</th>
              <th class="p-4">عنوان الـ IP</th>
              <th class="p-4">المتصفح / نظام التشغيل</th>
              <th class="p-4">الوقت والتاريخ</th>
              <th class="p-4 text-center">إجراء أمني</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-saand-border dark:divide-slate-800">
            <tr v-for="log in loginLogs" :key="log.id" class="hover:bg-slate-50 dark:hover:bg-slate-800/40">
              <td class="p-4">
                <span
                  :class="[
                    'px-2.5 py-1 rounded-full text-[10px] font-bold border inline-flex items-center gap-1.5',
                    log.status === 'success'
                      ? 'bg-emerald-50 dark:bg-emerald-950/40 text-saand-green border-emerald-200 dark:border-emerald-800'
                      : 'bg-red-50 dark:bg-red-950/40 text-saand-red border-red-200 dark:border-red-800 animate-pulse'
                  ]"
                >
                  <span class="w-1.5 h-1.5 rounded-full" :class="log.status === 'success' ? 'bg-saand-green' : 'bg-saand-red'"></span>
                  <span>{{ log.status === 'success' ? 'دخول ناجح ✓' : 'محاولة فاشلة ✗' }}</span>
                </span>
              </td>
              <td class="p-4 font-mono font-bold text-saand-dark dark:text-white">{{ log.email }}</td>
              <td class="p-4 font-mono text-saand-teal">{{ log.ipAddress }}</td>
              <td class="p-4 text-saand-gray dark:text-slate-400 max-w-xs truncate">{{ log.userAgent }}</td>
              <td class="p-4 font-mono text-saand-gray dark:text-slate-400">{{ log.createdAt }}</td>
              <td class="p-4 text-center">
                <button
                  v-if="log.status === 'failed'"
                  @click="quickBlockIp(log.ipAddress)"
                  class="px-2.5 py-1 bg-red-50 dark:bg-red-950/40 hover:bg-red-100 text-saand-red border border-red-200 dark:border-red-800 rounded-lg text-[10px] font-bold transition"
                >
                  حظر الـ IP ⛔
                </button>
                <span v-else class="text-[10px] text-saand-green font-bold">آمن ✓</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- ================= 2. الجلسات النشطة المشفرة ================= -->
    <div v-else-if="activeSecurityTab === 'sessions'" class="bg-white dark:bg-slate-900 rounded-2xl border border-saand-border dark:border-slate-800 overflow-hidden shadow-sm">
      <div class="overflow-x-auto">
        <table class="w-full text-start text-xs">
          <thead class="bg-saand-bg dark:bg-slate-800 text-saand-gray dark:text-slate-300 font-bold border-b border-saand-border dark:border-slate-700">
            <tr>
              <th class="p-4">المستخدم</th>
              <th class="p-4">البريد الإلكتروني</th>
              <th class="p-4">نوع الجهاز / الجلسة</th>
              <th class="p-4">تاريخ بدء الجلسة</th>
              <th class="p-4 text-center">إنهاء الجلسة فوراً</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-saand-border dark:divide-slate-800">
            <tr v-for="session in activeSessionsList" :key="session.id" class="hover:bg-slate-50 dark:hover:bg-slate-800/40">
              <td class="p-4 font-bold text-saand-dark dark:text-white">{{ session.userName }}</td>
              <td class="p-4 font-mono text-saand-gray dark:text-slate-300">{{ session.userEmail }}</td>
              <td class="p-4 font-mono text-saand-teal">🔑 {{ session.deviceName || 'Sanctum Web Session' }}</td>
              <td class="p-4 font-mono text-saand-gray dark:text-slate-400">{{ session.createdAt }}</td>
              <td class="p-4 text-center">
                <button
                  @click="handleRevokeSession(session.id)"
                  class="px-3 py-1 bg-red-50 dark:bg-red-950/40 hover:bg-red-100 text-saand-red border border-red-200 dark:border-red-800 rounded-lg text-xs font-bold transition"
                >
                  فصل الاتصال 🚫
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- ================= 3. سجل تدقيق المسؤولين (Audit Log) ================= -->
    <div v-else-if="activeSecurityTab === 'audit'" class="bg-white dark:bg-slate-900 rounded-2xl border border-saand-border dark:border-slate-800 overflow-hidden shadow-sm">
      <div class="overflow-x-auto">
        <table class="w-full text-start text-xs">
          <thead class="bg-saand-bg dark:bg-slate-800 text-saand-gray dark:text-slate-300 font-bold border-b border-saand-border dark:border-slate-700">
            <tr>
              <th class="p-4">المسؤول المنفذ</th>
              <th class="p-4">نوع العملية الحساسة</th>
              <th class="p-4">التفاصيل والتأثير</th>
              <th class="p-4">عنوان الـ IP للمسؤول</th>
              <th class="p-4">الوقت الموثق</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-saand-border dark:divide-slate-800">
            <tr v-for="log in auditLogsList" :key="log.id" class="hover:bg-slate-50 dark:hover:bg-slate-800/40">
              <td class="p-4 font-bold text-saand-dark dark:text-white flex items-center gap-2">
                <span>🛡️</span>
                <span>{{ log.adminName }}</span>
              </td>
              <td class="p-4">
                <span class="px-2.5 py-0.5 rounded-lg bg-sky-50 dark:bg-slate-800 text-saand-primary dark:text-sky-300 font-bold font-mono">
                  {{ log.action }}
                </span>
              </td>
              <td class="p-4 text-saand-dark dark:text-slate-200">{{ log.details }}</td>
              <td class="p-4 font-mono text-saand-teal">{{ log.ipAddress }}</td>
              <td class="p-4 font-mono text-saand-gray dark:text-slate-400">{{ log.createdAt }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div v-if="auditLogsList.length === 0" class="p-10 text-center text-xs text-saand-gray">لا توجد عمليات مسجلة حتى الآن.</div>
    </div>

    <!-- ================= 4. عناوين IP المحظورة ================= -->
    <div v-else-if="activeSecurityTab === 'blocked'" class="bg-white dark:bg-slate-900 rounded-2xl border border-saand-border dark:border-slate-800 overflow-hidden shadow-sm">
      <div class="overflow-x-auto">
        <table class="w-full text-start text-xs">
          <thead class="bg-saand-bg dark:bg-slate-800 text-saand-gray dark:text-slate-300 font-bold border-b border-saand-border dark:border-slate-700">
            <tr>
              <th class="p-4">عنوان IP المحظور</th>
              <th class="p-4">سبب الحظر الأمني</th>
              <th class="p-4">تم الحظر بواسطة</th>
              <th class="p-4">تاريخ الحظر</th>
              <th class="p-4 text-center">إلغاء الحظر</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-saand-border dark:divide-slate-800">
            <tr v-for="ip in blockedIpsList" :key="ip.id" class="hover:bg-slate-50 dark:hover:bg-slate-800/40">
              <td class="p-4 font-mono font-bold text-saand-red">{{ ip.ip_address }}</td>
              <td class="p-4 text-saand-dark dark:text-white">{{ ip.reason }}</td>
              <td class="p-4 text-saand-gray">{{ ip.blocked_by }}</td>
              <td class="p-4 font-mono text-saand-gray">{{ ip.created_at?.split('T')[0] }}</td>
              <td class="p-4 text-center">
                <button
                  @click="handleUnblockIp(ip.id)"
                  class="px-3 py-1 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 rounded-lg text-xs font-bold text-saand-green transition"
                >
                  فك الحظر ✓
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div v-if="blockedIpsList.length === 0" class="p-10 text-center text-xs text-saand-gray">لا توجد عناوين IP محظورة حالياً. المنظومة نظيفة تماماً.</div>
    </div>

    <!-- نافذة حظر IP منبثقة -->
    <div v-if="showBlockModal" class="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div class="bg-white dark:bg-slate-900 rounded-3xl max-w-md w-full p-6 sm:p-8 space-y-4 border border-saand-border dark:border-slate-800 shadow-2xl">
        <div class="flex items-center justify-between border-b border-saand-border dark:border-slate-800 pb-3">
          <h3 class="text-sm font-bold text-saand-red flex items-center gap-1.5">
            <span>⛔</span>
            <span>حظر عنوان IP في جدار الحماية</span>
          </h3>
          <button @click="showBlockModal = false" class="text-saand-gray hover:text-saand-dark text-base font-bold">✕</button>
        </div>

        <form @submit.prevent="submitBlockIp" class="space-y-3 text-xs">
          <div>
            <label class="block font-bold text-saand-dark dark:text-slate-300 mb-1">عنوان الـ IP المشبوه:</label>
            <input v-model="blockForm.ipAddress" required type="text" placeholder="192.168.1.100" class="w-full px-3 py-2 rounded-xl border border-saand-border dark:border-slate-700 bg-saand-bg dark:bg-slate-800 text-saand-dark dark:text-white font-mono" />
          </div>

          <div>
            <label class="block font-bold text-saand-dark dark:text-slate-300 mb-1">سبب الحظر الأمني:</label>
            <textarea v-model="blockForm.reason" rows="2" required placeholder="مثال: محاولات متكررة لتخمين كلمات المرور (Brute Force)..." class="w-full px-3 py-2 rounded-xl border border-saand-border dark:border-slate-700 bg-saand-bg dark:bg-slate-800 text-saand-dark dark:text-white"></textarea>
          </div>

          <div class="flex items-center justify-end gap-3 pt-3">
            <button type="button" @click="showBlockModal = false" class="px-4 py-2 border rounded-xl font-bold">إلغاء</button>
            <button type="submit" class="px-5 py-2 bg-saand-red text-white rounded-xl font-bold hover:bg-red-700">تأكيد الحظر</button>
          </div>
        </form>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue';
import api from '../../services/api';

const activeSecurityTab = ref('logins');

const overview = reactive({
  totalLogins: 0,
  failedLogins: 0,
  activeSessions: 0,
  blockedIpsCount: 0,
  auditLogsCount: 0,
});

const loginLogs = ref([]);
const activeSessionsList = ref([]);
const auditLogsList = ref([]);
const blockedIpsList = ref([]);

const showBlockModal = ref(false);
const blockForm = reactive({
  ipAddress: '',
  reason: ''
});

const loadSecurityData = async () => {
  try {
    const [overviewRes, loginsRes, sessionsRes, auditRes, blockedRes] = await Promise.all([
      api.get('/admin/security/overview'),
      api.get('/admin/security/logins'),
      api.get('/admin/security/sessions'),
      api.get('/admin/security/audit-logs'),
      api.get('/admin/security/blocked-ips')
    ]);

    if (overviewRes.data?.data) Object.assign(overview, overviewRes.data.data);
    loginLogs.value = loginsRes.data?.data || [];
    activeSessionsList.value = sessionsRes.data?.data || [];
    auditLogsList.value = auditRes.data?.data || [];
    blockedIpsList.value = blockedRes.data?.data || [];
  } catch (error) {
    console.error('خطأ في جلب بيانات الأمان:', error);
  }
};

onMounted(() => {
  loadSecurityData();
});

const handleRevokeSession = async (tokenId) => {
  if (confirm('هل أنت متأكد من رغبتك في إنهاء هذه الجلسة المشفرة وفصل الاتصال عن هذا الجهاز فوراً؟')) {
    try {
      await api.delete(`/admin/security/sessions/${tokenId}`);
      alert('تم إنهاء الجلسة بنجاح.');
      await loadSecurityData();
    } catch (err) {
      alert('فشل إنهاء الجلسة.');
    }
  }
};

const openBlockIpModal = () => {
  blockForm.ipAddress = '';
  blockForm.reason = '';
  showBlockModal.value = true;
};

const quickBlockIp = (ip) => {
  blockForm.ipAddress = ip;
  blockForm.reason = 'محاولات دخول فاشلة متكررة (Brute Force)';
  showBlockModal.value = true;
};

const submitBlockIp = async () => {
  try {
    await api.post('/admin/security/blocked-ips', blockForm);
    alert('تم حظر عنوان الـ IP بنجاح.');
    showBlockModal.value = false;
    await loadSecurityData();
  } catch (err) {
    alert(err.response?.data?.message || 'فشل حظر العنوان');
  }
};

const handleUnblockIp = async (id) => {
  if (confirm('هل ترغب بفك الحظر عن هذا العنوان؟')) {
    try {
      await api.delete(`/admin/security/blocked-ips/${id}`);
      await loadSecurityData();
    } catch (err) {
      alert('فشل فك الحظر.');
    }
  }
};
</script>
