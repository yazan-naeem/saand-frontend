<template>
  <div class="space-y-6">

    <!-- رأس الصفحة مع الإجراءات -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-saand-border dark:border-slate-800">
      <div>
        <div class="flex items-center gap-2">
          <h1 class="text-2xl font-black text-saand-dark dark:text-white">إدارة البلاغات ومكافحة الاحتيال</h1>
          <span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-50 dark:bg-amber-950/40 text-saand-orange border border-amber-300 dark:border-amber-800">
            مركز التهديدات
          </span>
        </div>
        <p class="text-xs text-saand-gray dark:text-slate-400 mt-1">متابعة البلاغات الواردة من المستخدمين حول روابط التصيد، الابتزاز، والصفحات الخبيثة.</p>
      </div>

      <button
        @click="loadReports"
        class="p-2.5 rounded-xl border border-saand-border dark:border-slate-700 bg-white dark:bg-slate-800 text-saand-dark dark:text-slate-200 text-xs font-bold hover:bg-slate-50 transition"
        title="تحديث البلاغات"
      >
        🔄 تحديث فوري
      </button>
    </div>

    <!-- شريط البحث والتصفية المتقدم للبلاغات -->
    <div class="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-saand-border dark:border-slate-800 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
      <div class="relative w-full md:w-80">
        <input
          v-model="searchQuery"
          type="text"
          placeholder="ابحث بموضوع البلاغ، الرابط، أو المبلّغ..."
          class="w-full ps-10 pe-4 py-2.5 bg-saand-bg dark:bg-slate-800 text-saand-dark dark:text-white rounded-xl border border-saand-border dark:border-slate-700 text-xs focus:ring-2 focus:ring-saand-teal focus:outline-none"
        />
        <span class="absolute start-3 top-2.5 text-saand-gray">🔍</span>
      </div>

      <div class="flex items-center gap-2.5 w-full md:w-auto overflow-x-auto text-xs">
        <!-- تصفية حسب الحالة -->
        <select
          v-model="selectedStatus"
          class="py-2.5 px-3 bg-saand-bg dark:bg-slate-800 text-saand-dark dark:text-white rounded-xl border border-saand-border dark:border-slate-700 focus:outline-none"
        >
          <option value="all">كافة الحالات (الكل)</option>
          <option value="pending">جديد (معلق)</option>
          <option value="in_progress">قيد المعالجة</option>
          <option value="resolved">تم الحل والإغلاق</option>
        </select>

        <!-- تصفية حسب درجة الخطورة -->
        <select
          v-model="selectedSeverity"
          class="py-2.5 px-3 bg-saand-bg dark:bg-slate-800 text-saand-dark dark:text-white rounded-xl border border-saand-border dark:border-slate-700 focus:outline-none"
        >
          <option value="all">كافة مستويات الخطورة</option>
          <option value="critical">🚨 حرج (Critical)</option>
          <option value="high">⚠️ مرتفع (High)</option>
          <option value="medium">متوسط (Medium)</option>
          <option value="low">منخفض (Low)</option>
        </select>

        <span class="text-saand-gray dark:text-slate-400 font-bold whitespace-nowrap">
          إجمالي: {{ filteredReports.length }}
        </span>
      </div>
    </div>

    <!-- جدول البلاغات التفاعلي -->
    <div class="bg-white dark:bg-slate-900 rounded-2xl border border-saand-border dark:border-slate-800 overflow-hidden shadow-sm">
      <div v-if="isLoading" class="p-12 text-center text-xs text-saand-teal font-bold animate-pulse">
        ⏳ جارِ تحميل البلاغات من قاعدة البيانات...
      </div>

      <div v-else-if="filteredReports.length > 0" class="overflow-x-auto">
        <table class="w-full text-start text-xs">
          <thead class="bg-saand-bg dark:bg-slate-800 text-saand-gray dark:text-slate-300 font-bold border-b border-saand-border dark:border-slate-700">
            <tr>
              <th class="p-4">نوع وموضوع البلاغ</th>
              <th class="p-4">مستوى الخطورة</th>
              <th class="p-4">الرابط المشبوه (إن وجد)</th>
              <th class="p-4">المبلّغ</th>
              <th class="p-4 text-center">حالة البلاغ</th>
              <th class="p-4">تاريخ الاستلام</th>
              <th class="p-4 text-center">الإجراءات</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-saand-border dark:divide-slate-800">
            <tr v-for="report in filteredReports" :key="report.id" class="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition">

              <td class="p-4">
                <div class="flex items-center gap-2">
                  <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 dark:bg-slate-800 text-saand-teal border border-slate-200 dark:border-slate-700">
                    {{ report.type }}
                  </span>
                  <div class="font-bold text-saand-dark dark:text-white max-w-xs truncate">{{ report.subject }}</div>
                </div>
              </td>

              <!-- درجة الخطورة -->
              <td class="p-4">
                <span
                  :class="[
                    'px-2.5 py-1 rounded-full text-[10px] font-bold border inline-flex items-center gap-1',
                    severityBadgeClasses[report.severity]
                  ]"
                >
                  <span>{{ severityLabels[report.severity] }}</span>
                </span>
              </td>

              <!-- الرابط المبلغ عنه -->
              <td class="p-4 font-mono text-saand-teal max-w-[180px] truncate">
                <span v-if="report.reportedUrl" :title="report.reportedUrl">🔗 {{ report.reportedUrl }}</span>
                <span v-else class="text-slate-400">لا يوجد رابط</span>
              </td>

              <!-- اسم المبلغ -->
              <td class="p-4 text-saand-gray dark:text-slate-300 font-medium">{{ report.reporterName }}</td>

              <!-- حالة البلاغ -->
              <td class="p-4 text-center">
                <span
                  :class="[
                    'px-2.5 py-0.5 rounded-full text-[10px] font-bold border',
                    statusBadgeClasses[report.status] || statusBadgeClasses.pending
                  ]"
                >
                  {{ statusLabels[report.status] || 'جديد' }}
                </span>
              </td>

              <td class="p-4 font-mono text-saand-gray dark:text-slate-400">{{ report.createdAt }}</td>

              <td class="p-4 text-center">
                <div class="flex items-center justify-center gap-2">
                  <button
                    @click="openReportDetail(report)"
                    class="px-2.5 py-1 rounded-lg bg-saand-primary hover:bg-saand-dark text-white font-bold text-[11px] transition shadow-sm"
                  >
                    معاينة ومعالجة 👁️
                  </button>
                  <button
                    @click="handleDeleteReport(report.id)"
                    class="p-1 rounded text-saand-red hover:bg-red-50 dark:hover:bg-red-950/40"
                    title="حذف البلاغ"
                  >
                    🗑️
                  </button>
                </div>
              </td>

            </tr>
          </tbody>
        </table>
      </div>

      <div v-else class="p-12 text-center text-xs text-saand-gray dark:text-slate-400">
        لا توجد بلاغات تطابق شروط التصفية والبحث الحالية.
      </div>
    </div>

    <!-- نافذة معاينة ومعالجة البلاغ (Report Detail & Processing Modal) -->
    <div v-if="showDetailModal && selectedReport" class="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div class="bg-white dark:bg-slate-900 rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto border border-saand-border dark:border-slate-800 shadow-2xl">

        <div class="flex items-center justify-between border-b border-saand-border dark:border-slate-800 pb-3">
          <div>
            <span class="text-[10px] text-saand-teal font-bold uppercase">بطاقة فحص البلاغ الأمني #{{ selectedReport.id }}</span>
            <h3 class="text-base font-bold text-saand-dark dark:text-white mt-0.5">{{ selectedReport.subject }}</h3>
          </div>
          <button @click="showDetailModal = false" class="text-saand-gray hover:text-saand-dark text-base font-bold">✕</button>
        </div>

        <div class="space-y-4 text-xs">
          <!-- تفاصيل الرابط المشبوه -->
          <div v-if="selectedReport.reportedUrl" class="p-3 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900 rounded-xl space-y-1">
            <span class="font-bold text-saand-red flex items-center gap-1">
              <span>⚠️</span>
              <span>الرابط المشبوه المُبلغ عنه:</span>
            </span>
            <div class="font-mono text-red-950 dark:text-red-300 break-all bg-white/70 dark:bg-slate-900/60 p-2 rounded border border-red-100 dark:border-red-900/50">
              {{ selectedReport.reportedUrl }}
            </div>
          </div>

          <!-- تفاصيل البلاغ من الضحية -->
          <div>
            <label class="block font-bold text-saand-dark dark:text-slate-300 mb-1">تفاصيل الواقعة من المبلّغ:</label>
            <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 leading-relaxed text-saand-dark dark:text-slate-200 whitespace-pre-line">
              {{ selectedReport.details }}
            </div>
          </div>

          <!-- نموذج معالجة المسؤول -->
          <form @submit.prevent="submitReportUpdate" class="space-y-4 pt-2 border-t border-saand-border dark:border-slate-800">
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block font-bold text-saand-dark dark:text-slate-300 mb-1">تحديث حالة البلاغ:</label>
                <select v-model="editForm.status" class="w-full px-3 py-2 rounded-xl border border-saand-border dark:border-slate-700 bg-saand-bg dark:bg-slate-800 text-saand-dark dark:text-white">
                  <option value="pending">جديد (معلق)</option>
                  <option value="in_progress">قيد المعالجة والمتابعة</option>
                  <option value="resolved">تم الحل والإغلاق (Resolved)</option>
                  <option value="dismissed">مرفوض (لا يمثل تهديداً)</option>
                </select>
              </div>

              <div>
                <label class="block font-bold text-saand-dark dark:text-slate-300 mb-1">درجة الخطورة:</label>
                <select v-model="editForm.severity" class="w-full px-3 py-2 rounded-xl border border-saand-border dark:border-slate-700 bg-saand-bg dark:bg-slate-800 text-saand-dark dark:text-white">
                  <option value="low">منخفض (Low)</option>
                  <option value="medium">متوسط (Medium)</option>
                  <option value="high">مرتفع (High)</option>
                  <option value="critical">🚨 حرج (Critical)</option>
                </select>
              </div>
            </div>

            <div>
              <label class="block font-bold text-saand-dark dark:text-slate-300 mb-1">الملاحظات والإجراءات الإدارية المتخذة:</label>
              <textarea
                v-model="editForm.adminNotes"
                rows="3"
                placeholder="اكتب التوجيهات الأمنية أو ما تم اتخاذه حيال هذا البلاغ (مثل: تم التبليغ لمزود الاستضافة لحجب النطاق)..."
                class="w-full px-3 py-2 rounded-xl border border-saand-border dark:border-slate-700 bg-saand-bg dark:bg-slate-800 text-saand-dark dark:text-white"
              ></textarea>
            </div>

            <div class="flex items-center justify-end gap-3 pt-2">
              <button type="button" @click="showDetailModal = false" class="px-4 py-2 border rounded-xl font-bold">إلغاء</button>
              <button type="submit" class="px-5 py-2 bg-saand-teal text-white rounded-xl font-bold hover:bg-[#12667d]">حفظ وتحديث البلاغ</button>
            </div>
          </form>
        </div>

      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue';
import api from '../../services/api';

const reports = ref([]);
const isLoading = ref(true);

const searchQuery = ref('');
const selectedStatus = ref('all');
const selectedSeverity = ref('all');

const showDetailModal = ref(false);
const selectedReport = ref(null);

const editForm = reactive({
  status: 'pending',
  severity: 'medium',
  adminNotes: ''
});

const severityLabels = {
  critical: '🚨 حرج جداً',
  high: '⚠️ مرتفع',
  medium: 'متوسط',
  low: 'منخفض'
};

const severityBadgeClasses = {
  critical: 'bg-red-50 dark:bg-red-950/40 text-saand-red border-red-300 dark:border-red-800 animate-pulse font-black',
  high: 'bg-amber-50 dark:bg-amber-950/40 text-saand-orange border-amber-300 dark:border-amber-800 font-bold',
  medium: 'bg-sky-50 dark:bg-slate-800 text-saand-teal border-sky-200 dark:border-slate-700',
  low: 'bg-slate-50 dark:bg-slate-800 text-slate-500 border-slate-200 dark:border-slate-700'
};

const statusLabels = {
  pending: 'جديد (معلق)',
  in_progress: 'قيد المعالجة',
  resolved: 'تم الحل ✓',
  dismissed: 'مغلق / مرفوض'
};

const statusBadgeClasses = {
  pending: 'bg-amber-50 text-amber-700 border-amber-300',
  in_progress: 'bg-sky-50 text-sky-700 border-sky-300',
  resolved: 'bg-emerald-50 text-emerald-700 border-emerald-300',
  dismissed: 'bg-slate-100 text-slate-600 border-slate-300'
};

const loadReports = async () => {
  isLoading.value = true;
  try {
    const res = await api.get('/admin/reports');
    reports.value = res.data.data || [];
  } catch (err) {
    console.error('فشل جلب البلاغات');
  } finally {
    isLoading.value = false;
  }
};

onMounted(() => {
  loadReports();
});

const filteredReports = computed(() => {
  return reports.value.filter(r => {
    const q = searchQuery.value.toLowerCase();
    const subject = (r.subject || '').toLowerCase();
    const details = (r.details || '').toLowerCase();
    const reporter = (r.reporterName || '').toLowerCase();
    const url = (r.reportedUrl || '').toLowerCase();

    const matchesSearch = subject.includes(q) || details.includes(q) || reporter.includes(q) || url.includes(q);
    const matchesStatus = selectedStatus.value === 'all' || r.status === selectedStatus.value;
    const matchesSeverity = selectedSeverity.value === 'all' || r.severity === selectedSeverity.value;

    return matchesSearch && matchesStatus && matchesSeverity;
  });
});

const openReportDetail = (report) => {
  selectedReport.value = report;
  editForm.status = report.status;
  editForm.severity = report.severity;
  editForm.adminNotes = report.adminNotes || '';
  showDetailModal.value = true;
};

const submitReportUpdate = async () => {
  try {
    await api.put(`/admin/reports/${selectedReport.value.id}`, editForm);
    alert('تم تحديث البلاغ وتوثيق العملية في سجل الأمان بنجاح!');
    showDetailModal.value = false;
    await loadReports();
  } catch (err) {
    alert('فشل تحديث البلاغ.');
  }
};

const handleDeleteReport = async (id) => {
  if (confirm('هل أنت متأكد من حذف هذا البلاغ؟')) {
    try {
      await api.delete(`/admin/reports/${id}`);
      await loadReports();
    } catch (err) {
      alert('فشل حذف البلاغ.');
    }
  }
};
</script>
