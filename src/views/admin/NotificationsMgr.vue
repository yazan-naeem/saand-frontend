<template>
  <div class="space-y-6">

    <!-- رأس الصفحة مع الإجراءات -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-saand-border dark:border-slate-800">
      <div>
        <div class="flex items-center gap-2">
          <h1 class="text-2xl font-black text-saand-dark dark:text-white">مركز إدارة الإشعارات والتعاميم</h1>
          <span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-sky-50 dark:bg-slate-800 text-saand-teal border border-saand-teal/30">
            تنبيهات فورية
          </span>
        </div>
        <p class="text-xs text-saand-gray dark:text-slate-400 mt-1">بث التنبيهات الأمنية العاجلة، إعلانات المنصة، وإرسال إشعارات موجهة لفئات محددة.</p>
      </div>

      <div class="flex items-center gap-3">
        <button
          @click="loadNotifications"
          class="p-2.5 rounded-xl border border-saand-border dark:border-slate-700 bg-white dark:bg-slate-800 text-saand-dark dark:text-slate-200 text-xs font-bold hover:bg-slate-50 transition"
          title="تحديث الإشعارات"
        >
          🔄
        </button>

        <button
          @click="showCreateModal = true"
          class="px-5 py-2.5 rounded-xl bg-saand-teal hover:bg-[#12667d] text-white text-xs font-bold shadow-md transition flex items-center gap-1.5"
        >
          <span>🔔➕</span>
          <span>إنشاء إشعار / تعميم جديد</span>
        </button>
      </div>
    </div>

    <!-- شريط البحث والفلترة -->
    <div class="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-saand-border dark:border-slate-800 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
      <div class="relative w-full sm:w-80">
        <input
          v-model="searchQuery"
          type="text"
          placeholder="ابحث بعنوان الإشعار أو نصه..."
          class="w-full ps-10 pe-4 py-2.5 bg-saand-bg dark:bg-slate-800 text-saand-dark dark:text-white rounded-xl border border-saand-border dark:border-slate-700 text-xs focus:ring-2 focus:ring-saand-teal focus:outline-none"
        />
        <span class="absolute start-3 top-2.5 text-saand-gray">🔍</span>
      </div>

      <div class="flex items-center gap-3 w-full sm:w-auto overflow-x-auto text-xs">
        <!-- تصفية حسب نوع الإشعار -->
        <select
          v-model="selectedType"
          class="py-2.5 px-3 bg-saand-bg dark:bg-slate-800 text-saand-dark dark:text-white rounded-xl border border-saand-border dark:border-slate-700 focus:outline-none"
        >
          <option value="all">كافة الأنواع</option>
          <option value="urgent">🚨 تنبيه أمني عاجل</option>
          <option value="security_alert">🛡️ تحديث أمني</option>
          <option value="announcement">📢 تعميم عام</option>
          <option value="update">⚙️ صيانة وتحديث</option>
        </select>

        <!-- تصفية حسب الجمهور المستهدف -->
        <select
          v-model="selectedTarget"
          class="py-2.5 px-3 bg-saand-bg dark:bg-slate-800 text-saand-dark dark:text-white rounded-xl border border-saand-border dark:border-slate-700 focus:outline-none"
        >
          <option value="all">الكل (كافة المستخدمين)</option>
          <option value="user">المستخدمين فقط</option>
          <option value="admin">الإدارة فقط</option>
          <option value="moderator">المشرفين فقط</option>
        </select>

        <span class="text-xs text-saand-gray dark:text-slate-400 font-bold whitespace-nowrap">
          إجمالي: {{ filteredNotifications.length }}
        </span>
      </div>
    </div>

    <!-- جدول سجل الإشعارات التفاعلي المتجاوب -->
    <div class="bg-white dark:bg-slate-900 rounded-2xl border border-saand-border dark:border-slate-800 overflow-hidden shadow-sm p-4 sm:p-6 space-y-4">

      <div v-if="isLoading" class="p-12 text-center text-xs text-saand-teal font-bold animate-pulse">
        ⏳ جارِ تحميل سجل الإشعارات من السيرفر...
      </div>

      <div v-else-if="paginatedNotifications.length > 0" class="overflow-x-auto">
        <table class="w-full text-start text-xs">
          <thead class="bg-saand-bg dark:bg-slate-800 text-saand-gray dark:text-slate-300 font-bold border-b border-saand-border dark:border-slate-700">
            <tr>
              <th class="p-4">نوع الإشعار</th>
              <th class="p-4">عنوان الإشعار ومحتواه</th>
              <th class="p-4">الفئة المستهدفة</th>
              <th class="p-4">مرسل الإشعار</th>
              <th class="p-4">تاريخ الإرسال</th>
              <th class="p-4 text-center">إجراء</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-saand-border dark:divide-slate-800">
            <tr v-for="notif in paginatedNotifications" :key="notif.id" class="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition">

              <!-- نوع الإشعار -->
              <td class="p-4">
                <span
                  :class="[
                    'px-2.5 py-1 rounded-full text-[10px] font-bold border inline-flex items-center gap-1',
                    typeBadgeClasses[notif.type] || typeBadgeClasses.announcement
                  ]"
                >
                  {{ typeLabels[notif.type] || 'تعميم عام' }}
                </span>
              </td>

              <!-- العنوان والمحتوى -->
              <td class="p-4">
                <div class="font-bold text-saand-dark dark:text-white max-w-sm truncate">{{ notif.title }}</div>
                <div class="text-[11px] text-saand-gray dark:text-slate-400 max-w-md truncate mt-0.5">{{ notif.message }}</div>
              </td>

              <!-- الفئة المستهدفة -->
              <td class="p-4">
                <span class="px-2 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-medium text-[11px]">
                  {{ targetLabels[notif.targetRole] || 'الجميع' }}
                </span>
              </td>

              <td class="p-4 text-saand-gray dark:text-slate-300 font-medium">{{ notif.sentBy }}</td>
              <td class="p-4 font-mono text-saand-gray dark:text-slate-400">{{ notif.createdAt }}</td>

              <td class="p-4 text-center">
                <button
                  @click="handleDelete(notif.id)"
                  class="p-1.5 rounded-lg text-saand-red hover:bg-red-50 dark:hover:bg-red-950/40 transition"
                  title="حذف الإشعار"
                >
                  🗑️
                </button>
              </td>

            </tr>
          </tbody>
        </table>
      </div>

      <div v-else class="p-12 text-center text-xs text-saand-gray dark:text-slate-400">
        لا توجد إشعارات تطابق شروط التصفية والبحث الحالية.
      </div>

      <!-- مكون الترقيم الموحد (Pagination) -->
      <BasePagination
        :current-page="currentPage"
        :total-items="filteredNotifications.length"
        :per-page="perPage"
        @change-page="currentPage = $event"
      />
    </div>

    <!-- نافذة إنشاء وبث إشعار جديد (Modal) -->
    <div v-if="showCreateModal" class="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div class="bg-white dark:bg-slate-900 rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-4 border border-saand-border dark:border-slate-800 shadow-2xl">
        <div class="flex items-center justify-between border-b border-saand-border dark:border-slate-800 pb-3">
          <h3 class="text-sm font-bold text-saand-dark dark:text-white flex items-center gap-1.5">
            <span>📢</span>
            <span>بث إشعار أمني / تعميم للمنصة</span>
          </h3>
          <button @click="showCreateModal = false" class="text-saand-gray hover:text-saand-dark text-base font-bold">✕</button>
        </div>

        <form @submit.prevent="submitNotification" class="space-y-3.5 text-xs">
          <div>
            <label class="block font-bold text-saand-dark dark:text-slate-300 mb-1">عنوان الإشعار:</label>
            <input v-model="form.title" required type="text" placeholder="مثال: تنبيه أمني عاجل لمستخدمي هواتف أندرويد..." class="w-full px-3 py-2.5 rounded-xl border border-saand-border dark:border-slate-700 bg-saand-bg dark:bg-slate-800 text-saand-dark dark:text-white focus:outline-none" />
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block font-bold text-saand-dark dark:text-slate-300 mb-1">نوع الإشعار والأولوية:</label>
              <select v-model="form.type" class="w-full px-3 py-2.5 rounded-xl border border-saand-border dark:border-slate-700 bg-saand-bg dark:bg-slate-800 text-saand-dark dark:text-white focus:outline-none">
                <option value="urgent">🚨 تنبيه أمني عاجل (Urgent)</option>
                <option value="security_alert">🛡️ تحديث أمني دوري</option>
                <option value="announcement">📢 تعميم عام للمنصة</option>
                <option value="update">⚙️ إشعار صيانة وتحديث</option>
              </select>
            </div>

            <div>
              <label class="block font-bold text-saand-dark dark:text-slate-300 mb-1">الجمهور المستهدف:</label>
              <select v-model="form.targetRole" class="w-full px-3 py-2.5 rounded-xl border border-saand-border dark:border-slate-700 bg-saand-bg dark:bg-slate-800 text-saand-dark dark:text-white focus:outline-none">
                <option value="all">كافة المستخدمين (الجميع)</option>
                <option value="user">المستخدمين المسجلين فقط</option>
                <option value="moderator">فريق المشرفين فقط</option>
                <option value="admin">المدراء والمسؤولين فقط</option>
              </select>
            </div>
          </div>

          <div>
            <label class="block font-bold text-saand-dark dark:text-slate-300 mb-1">نص وتفاصيل الإشعار:</label>
            <textarea v-model="form.message" rows="4" required placeholder="اكتب التوجيه الأمني أو نص التعميم كاملاً..." class="w-full px-3 py-2 rounded-xl border border-saand-border dark:border-slate-700 bg-saand-bg dark:bg-slate-800 text-saand-dark dark:text-white focus:outline-none leading-relaxed"></textarea>
          </div>

          <div class="flex items-center justify-end gap-3 pt-3 border-t border-saand-border dark:border-slate-800">
            <button type="button" @click="showCreateModal = false" class="px-4 py-2 border rounded-xl font-bold">إلغاء</button>
            <button type="submit" class="px-5 py-2 bg-saand-teal text-white rounded-xl font-bold hover:bg-[#12667d] transition shadow-md">بث الإشعار الآن</button>
          </div>
        </form>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue';
import api from '../../services/api';
import BasePagination from '../../components/common/BasePagination.vue';

const notifications = ref([]);
const isLoading = ref(true);

const searchQuery = ref('');
const selectedType = ref('all');
const selectedTarget = ref('all');

// إعدادات الترقيم (Pagination)
const currentPage = ref(1);
const perPage = ref(5);

const showCreateModal = ref(false);

const form = reactive({
  title: '',
  message: '',
  type: 'announcement',
  targetRole: 'all'
});

const typeLabels = {
  urgent: '🚨 عاجل جداً',
  security_alert: '🛡️ تحديث أمني',
  announcement: '📢 تعميم عام',
  update: '⚙️ صيانة'
};

const typeBadgeClasses = {
  urgent: 'bg-red-50 dark:bg-red-950/40 text-saand-red border-red-300 dark:border-red-800 animate-pulse font-bold',
  security_alert: 'bg-amber-50 dark:bg-amber-950/40 text-saand-orange border-amber-300 dark:border-amber-800 font-bold',
  announcement: 'bg-sky-50 dark:bg-slate-800 text-saand-teal border-sky-200 dark:border-slate-700 font-medium',
  update: 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
};

const targetLabels = {
  all: 'كافة المستخدمين (الجميع)',
  user: 'المستخدمين فقط',
  admin: 'المدراء فقط',
  moderator: 'المشرفين فقط'
};

const loadNotifications = async () => {
  isLoading.value = true;
  try {
    const res = await api.get('/admin/notifications');
    notifications.value = res.data.data || [];
  } catch (err) {
    console.error('فشل جلب الإشعارات');
  } finally {
    isLoading.value = false;
  }
};

onMounted(() => {
  loadNotifications();
});

const filteredNotifications = computed(() => {
  return notifications.value.filter(n => {
    const q = searchQuery.value.toLowerCase();
    const title = (n.title || '').toLowerCase();
    const msg = (n.message || '').toLowerCase();

    const matchesSearch = title.includes(q) || msg.includes(q);
    const matchesType = selectedType.value === 'all' || n.type === selectedType.value;
    const matchesTarget = selectedTarget.value === 'all' || n.targetRole === selectedTarget.value;

    return matchesSearch && matchesType && matchesTarget;
  });
});

// مصفوفة العناصر المقتطعة للصفحة الحالية (Client Pagination)
const paginatedNotifications = computed(() => {
  const start = (currentPage.value - 1) * perPage.value;
  return filteredNotifications.value.slice(start, start + perPage.value);
});

const submitNotification = async () => {
  try {
    await api.post('/admin/notifications', form);
    alert('تم بث الإشعار بنجاح وإدراجه في قائمة التنبيهات!');
    showCreateModal.value = false;
    form.title = '';
    form.message = '';
    form.type = 'announcement';
    form.targetRole = 'all';
    await loadNotifications();
  } catch (err) {
    alert(err.response?.data?.message || 'فشل إرسال الإشعار.');
  }
};

const handleDelete = async (id) => {
  if (confirm('هل ترغب بحذف هذا الإشعار من سجل المنصة؟')) {
    try {
      await api.delete(`/admin/notifications/${id}`);
      await loadNotifications();
    } catch (err) {
      alert('فشل حذف الإشعار.');
    }
  }
};
</script>
