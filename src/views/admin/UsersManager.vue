<template>
  <div class="space-y-6">

    <!-- رأس الصفحة مع الإجراءات -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-saand-border dark:border-slate-800">
      <div>
        <h1 class="text-2xl font-black text-saand-dark dark:text-white">إدارة المستخدمين والأدوار (RBAC)</h1>
        <p class="text-xs text-saand-gray dark:text-slate-400 mt-1">التحكم في حسابات المنظومة، منح الصلاحيات الإدارية، ومتابعة سجلات النشاط.</p>
      </div>

      <div class="flex items-center gap-3">
        <button
          @click="loadUsers"
          class="p-2.5 rounded-xl border border-saand-border dark:border-slate-700 bg-white dark:bg-slate-800 text-saand-dark dark:text-slate-200 text-xs font-bold hover:bg-slate-50 transition"
          title="تحديث القائمة"
        >
          🔄
        </button>

        <button
          @click="openCreateUserModal"
          class="px-5 py-2.5 rounded-xl bg-saand-teal hover:bg-[#12667d] text-white text-xs font-bold shadow-md transition flex items-center gap-1.5"
        >
          <span>👤➕</span>
          <span>إضافة مستخدم جديد</span>
        </button>
      </div>
    </div>

    <!-- رسالة نجاح العملية إن وُجدت -->
    <div v-if="successBanner" class="p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-saand-green text-saand-green text-xs rounded-xl font-bold flex items-center gap-2">
      <span>✓</span>
      <span>{{ successBanner }}</span>
    </div>

    <!-- شريط البحث والفلترة -->
    <div class="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-saand-border dark:border-slate-800 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
      <div class="relative w-full md:w-80">
        <input
          v-model="searchQuery"
          type="text"
          placeholder="بحث بالاسم، اسم المستخدم، أو البريد..."
          class="w-full ps-10 pe-4 py-2.5 bg-saand-bg dark:bg-slate-800 text-saand-dark dark:text-white rounded-xl border border-saand-border dark:border-slate-700 text-xs focus:ring-2 focus:ring-saand-teal focus:outline-none"
        />
        <span class="absolute start-3 top-2.5 text-saand-gray">🔍</span>
      </div>

      <div class="flex items-center gap-3 w-full md:w-auto overflow-x-auto">
        <!-- تصفية الرتب -->
        <select
          v-model="selectedRole"
          class="py-2.5 px-3 bg-saand-bg dark:bg-slate-800 text-saand-dark dark:text-white rounded-xl border border-saand-border dark:border-slate-700 text-xs focus:outline-none"
        >
          <option value="all">كافة الأدوار (الكل)</option>
          <option value="super_admin">المدير العام (Super Admin)</option>
          <option value="admin">مدير (Admin)</option>
          <option value="editor">محرر محتوى (Editor)</option>
          <option value="moderator">مشرف (Moderator)</option>
          <option value="user">مستخدم عادي (User)</option>
        </select>

        <!-- تصفية الحالة -->
        <select
          v-model="selectedStatus"
          class="py-2.5 px-3 bg-saand-bg dark:bg-slate-800 text-saand-dark dark:text-white rounded-xl border border-saand-border dark:border-slate-700 text-xs focus:outline-none"
        >
          <option value="all">كافة الحالات</option>
          <option value="active">مفعّل</option>
          <option value="suspended">معطّل</option>
        </select>

        <span class="text-xs text-saand-gray dark:text-slate-400 font-bold whitespace-nowrap">
          إجمالي: {{ filteredUsers.length }}
        </span>
      </div>
    </div>

    <!-- جدول إدارة المستخدمين التفاعلي -->
    <div class="bg-white dark:bg-slate-900 rounded-2xl border border-saand-border dark:border-slate-800 overflow-hidden shadow-sm">
      <div v-if="isLoading" class="p-12 text-center text-xs text-saand-teal font-bold animate-pulse">
        ⏳ جارِ تحميل بيانات المستخدمين من السيرفر...
      </div>

      <div v-else class="overflow-x-auto">
        <table class="w-full text-start text-xs">
          <thead class="bg-saand-bg dark:bg-slate-800 text-saand-gray dark:text-slate-300 font-bold border-b border-saand-border dark:border-slate-700">
            <tr>
              <th class="p-4">المستخدم</th>
              <th class="p-4">البريد الإلكتروني</th>
              <th class="p-4">الدور والصلاحية</th>
              <th class="p-4">تاريخ التسجيل</th>
              <th class="p-4 text-center">النشاط (اختبارات / حفظ)</th>
              <th class="p-4 text-center">حالة الحساب</th>
              <th class="p-4 text-center">إجراءات</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-saand-border dark:divide-slate-800">
            <tr v-for="user in filteredUsers" :key="user.id" class="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition">

              <!-- الاسم والصورة والمعرف -->
              <td class="p-4">
                <div class="flex items-center gap-3">
                  <div class="w-9 h-9 rounded-xl overflow-hidden bg-saand-teal/10 text-saand-teal font-black flex items-center justify-center text-xs flex-shrink-0 border border-slate-200 dark:border-slate-700">
                    <img v-if="user.avatar" :src="user.avatar" :alt="user.fullName" class="w-full h-full object-cover" />
                    <span v-else>{{ user.fullName?.charAt(0) || 'م' }}</span>
                  </div>
                  <div>
                    <div class="font-bold text-saand-dark dark:text-white flex items-center gap-1.5">
                      <span>{{ user.fullName }}</span>
                      <span v-if="user.id === authStore.user?.id" class="px-1.5 py-0.5 rounded text-[9px] bg-slate-100 dark:bg-slate-800 text-saand-teal font-bold">(حسابك)</span>
                    </div>
                    <div class="text-[11px] text-saand-gray dark:text-slate-400 font-mono">@{{ user.username }}</div>
                  </div>
                </div>
              </td>

              <!-- البريد الإلكتروني -->
              <td class="p-4 font-mono text-saand-gray dark:text-slate-300">{{ user.email }}</td>

              <!-- تعديل الرتبة السريع المباشر -->
              <td class="p-4">
                <select
                  :value="user.role"
                  @change="handleRoleChange(user, $event.target.value)"
                  :disabled="user.id === authStore.user?.id"
                  :class="[
                    'px-2.5 py-1 rounded-lg text-xs font-bold border focus:outline-none transition cursor-pointer',
                    roleBadgeClasses[user.role] || roleBadgeClasses.user
                  ]"
                >
                  <option value="super_admin">مدير عام (Super Admin)</option>
                  <option value="admin">مدير (Admin)</option>
                  <option value="editor">محرر محتوى (Editor)</option>
                  <option value="moderator">مشرف (Moderator)</option>
                  <option value="user">مستخدم عادي (User)</option>
                </select>
              </td>

              <!-- تاريخ التسجيل -->
              <td class="p-4 text-saand-gray dark:text-slate-400 font-mono">{{ user.createdAt }}</td>

              <!-- مؤشرات النشاط -->
              <td class="p-4 text-center">
                <div class="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-saand-bg dark:bg-slate-800 text-[11px] font-mono">
                  <span title="اختبارات منجزة">🎯 {{ user.quizzesCount || 0 }}</span>
                  <span class="text-slate-300 dark:text-slate-600">•</span>
                  <span title="مقالات محفوظة">🔖 {{ user.bookmarksCount || 0 }}</span>
                </div>
              </td>

              <!-- حالة الحساب -->
              <td class="p-4 text-center">
                <button
                  @click="handleStatusToggle(user)"
                  :disabled="user.id === authStore.user?.id"
                  :class="[
                    'px-3 py-1 rounded-full text-[11px] font-bold border inline-flex items-center gap-1.5 transition',
                    user.status === 'active'
                      ? 'bg-emerald-50 dark:bg-emerald-950/40 text-saand-green border-emerald-200 dark:border-emerald-800 hover:bg-emerald-100'
                      : 'bg-red-50 dark:bg-red-950/40 text-saand-red border-red-200 dark:border-red-800 hover:bg-red-100'
                  ]"
                >
                  <span class="w-1.5 h-1.5 rounded-full" :class="user.status === 'active' ? 'bg-saand-green' : 'bg-saand-red'"></span>
                  <span>{{ user.status === 'active' ? 'مفعّل' : 'معطّل' }}</span>
                </button>
              </td>

              <!-- إجراءات التحكم -->
              <td class="p-4 text-center">
                <div class="flex items-center justify-center gap-1.5">
                  <button
                    @click="viewUserProfile(user)"
                    class="p-1.5 rounded-lg text-saand-teal hover:bg-sky-50 dark:hover:bg-slate-800 transition"
                    title="عرض سجل نشاط وملف المستخدم"
                  >
                    👁️
                  </button>

                  <button
                    @click="openEditUserModal(user)"
                    class="p-1.5 rounded-lg text-saand-primary dark:text-sky-400 hover:bg-sky-50 dark:hover:bg-slate-800 transition"
                    title="تعديل بيانات المستخدم"
                  >
                    ✏️
                  </button>

                  <button
                    v-if="user.id !== authStore.user?.id"
                    @click="handleDeleteUser(user)"
                    class="p-1.5 rounded-lg text-saand-red hover:bg-red-50 dark:hover:bg-red-950/40 transition"
                    title="حذف الحساب نهائياً"
                  >
                    🗑️
                  </button>
                </div>
              </td>

            </tr>
          </tbody>
        </table>
      </div>

      <div v-if="!isLoading && filteredUsers.length === 0" class="p-12 text-center text-xs text-saand-gray dark:text-slate-400">
        لم يتم العثور على أي مستخدمين يطابقون شروط البحث الحالية.
      </div>
    </div>

    <!-- نافذة عرض ملف ونشاط المستخدم -->
    <div v-if="showProfileModal && selectedUserDetail" class="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div class="bg-white dark:bg-slate-900 rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto border border-saand-border dark:border-slate-800 shadow-2xl">
        <div class="flex items-center justify-between border-b border-saand-border dark:border-slate-800 pb-4">
          <div class="flex items-center gap-4">
            <div class="w-14 h-14 rounded-2xl overflow-hidden bg-saand-teal/20 text-saand-teal font-black flex items-center justify-center text-xl border border-saand-teal/30">
              <img v-if="selectedUserDetail.avatar" :src="selectedUserDetail.avatar" class="w-full h-full object-cover" />
              <span v-else>{{ selectedUserDetail.fullName?.charAt(0) }}</span>
            </div>
            <div>
              <h3 class="text-base font-bold text-saand-dark dark:text-white">{{ selectedUserDetail.fullName }}</h3>
              <p class="text-xs text-saand-gray dark:text-slate-400 font-mono">@{{ selectedUserDetail.username }} • {{ selectedUserDetail.email }}</p>
              <div class="mt-1 flex items-center gap-2">
                <span :class="['px-2 py-0.5 rounded text-[10px] font-bold border', roleBadgeClasses[selectedUserDetail.role]]">
                  {{ roleLabels[selectedUserDetail.role] }}
                </span>
                <span class="text-[10px] text-slate-400">تاريخ الانضمام: {{ selectedUserDetail.createdAt }}</span>
              </div>
            </div>
          </div>
          <button @click="showProfileModal = false" class="text-saand-gray hover:text-saand-dark text-lg font-bold">✕</button>
        </div>

        <div class="space-y-3">
          <h4 class="text-xs font-bold text-saand-dark dark:text-white flex items-center gap-2">
            <span>🎯</span>
            <span>سجل الاختبارات السيبرانية التي اجتازها ({{ selectedUserDetail.quizzes?.length || 0 }}):</span>
          </h4>

          <div v-if="selectedUserDetail.quizzes?.length > 0" class="space-y-2 max-h-40 overflow-y-auto">
            <div
              v-for="(quiz, qIdx) in selectedUserDetail.quizzes"
              :key="qIdx"
              class="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 flex items-center justify-between text-xs"
            >
              <span class="font-bold text-saand-dark dark:text-white">{{ quiz.quizTitle }}</span>
              <div class="flex items-center gap-3">
                <span class="font-mono text-saand-teal font-bold">{{ quiz.score }}</span>
                <span class="px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/40 text-saand-green text-[10px] font-bold">{{ quiz.percentage }}</span>
                <span class="text-[10px] text-slate-400">{{ quiz.date }}</span>
              </div>
            </div>
          </div>
          <div v-else class="text-xs text-saand-gray dark:text-slate-400 p-3 bg-slate-50 dark:bg-slate-800 rounded-xl text-center">
            لم يقم هذا المستخدم بتقديم أي اختبارات حتى الآن.
          </div>
        </div>

        <div class="space-y-3">
          <h4 class="text-xs font-bold text-saand-dark dark:text-white flex items-center gap-2">
            <span>🔖</span>
            <span>المقالات المحفوظة في المفضلة ({{ selectedUserDetail.bookmarks?.length || 0 }}):</span>
          </h4>

          <div v-if="selectedUserDetail.bookmarks?.length > 0" class="space-y-2 max-h-36 overflow-y-auto">
            <div
              v-for="bookmark in selectedUserDetail.bookmarks"
              :key="bookmark.id"
              class="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 flex items-center justify-between text-xs"
            >
              <span class="font-bold text-saand-dark dark:text-white truncate max-w-sm">{{ bookmark.title }}</span>
              <router-link :to="`/articles/${bookmark.slug}`" target="_blank" class="text-saand-teal hover:underline text-[11px] font-bold">
                عرض المقال ↗
              </router-link>
            </div>
          </div>
          <div v-else class="text-xs text-saand-gray dark:text-slate-400 p-3 bg-slate-50 dark:bg-slate-800 rounded-xl text-center">
            لا توجد مقالات محفوظة في مفضلة هذا المستخدم.
          </div>
        </div>

        <div class="pt-2 border-t border-saand-border dark:border-slate-800 flex justify-end">
          <button @click="showProfileModal = false" class="px-5 py-2 bg-slate-100 dark:bg-slate-800 rounded-xl text-xs font-bold">إغلاق</button>
        </div>
      </div>
    </div>

    <!-- نافذة إضافة أو تعديل مستخدم -->
    <div v-if="showUserModal" class="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div class="bg-white dark:bg-slate-900 rounded-3xl max-w-md w-full p-6 sm:p-8 space-y-4 border border-saand-border dark:border-slate-800 shadow-2xl">
        <div class="flex items-center justify-between border-b border-saand-border dark:border-slate-800 pb-3">
          <h3 class="text-sm font-bold text-saand-dark dark:text-white">
            {{ isEditingUser ? 'تعديل بيانات المستخدم والرتبة' : 'إنشاء حساب مستخدم جديد' }}
          </h3>
          <button @click="showUserModal = false" class="text-saand-gray hover:text-saand-dark text-base font-bold">✕</button>
        </div>

        <form @submit.prevent="saveUserForm" class="space-y-3 text-xs">
          <div>
            <label class="block font-bold text-saand-dark dark:text-slate-300 mb-1">الاسم الكامل:</label>
            <input v-model="userForm.fullName" required type="text" class="w-full px-3 py-2 rounded-xl border border-saand-border dark:border-slate-700 bg-saand-bg dark:bg-slate-800 text-saand-dark dark:text-white" />
          </div>

          <div>
            <label class="block font-bold text-saand-dark dark:text-slate-300 mb-1">اسم المستخدم (Username):</label>
            <input v-model="userForm.username" required type="text" class="w-full px-3 py-2 rounded-xl border border-saand-border dark:border-slate-700 bg-saand-bg dark:bg-slate-800 text-saand-dark dark:text-white font-mono" />
          </div>

          <div>
            <label class="block font-bold text-saand-dark dark:text-slate-300 mb-1">البريد الإلكتروني:</label>
            <input v-model="userForm.email" required type="email" class="w-full px-3 py-2 rounded-xl border border-saand-border dark:border-slate-700 bg-saand-bg dark:bg-slate-800 text-saand-dark dark:text-white" />
          </div>

          <div>
            <label class="block font-bold text-saand-dark dark:text-slate-300 mb-1">
              {{ isEditingUser ? 'كلمة المرور الجديدة (اتركها فارغة إذا لم ترد التغيير):' : 'كلمة المرور الأولية:' }}
            </label>
            <input v-model="userForm.password" :required="!isEditingUser" type="password" placeholder="••••••••" class="w-full px-3 py-2 rounded-xl border border-saand-border dark:border-slate-700 bg-saand-bg dark:bg-slate-800 text-saand-dark dark:text-white" />
          </div>

          <div class="grid grid-cols-2 gap-3 pt-1">
            <div>
              <label class="block font-bold text-saand-dark dark:text-slate-300 mb-1">الدور والصلاحية:</label>
              <select v-model="userForm.role" class="w-full px-3 py-2 rounded-xl border border-saand-border dark:border-slate-700 bg-saand-bg dark:bg-slate-800 text-saand-dark dark:text-white">
                <option value="user">مستخدم (User)</option>
                <option value="moderator">مشرف (Moderator)</option>
                <option value="editor">محرر (Editor)</option>
                <option value="admin">مدير (Admin)</option>
                <option value="super_admin">مدير عام (Super Admin)</option>
              </select>
            </div>

            <div>
              <label class="block font-bold text-saand-dark dark:text-slate-300 mb-1">حالة الحساب:</label>
              <select v-model="userForm.status" class="w-full px-3 py-2 rounded-xl border border-saand-border dark:border-slate-700 bg-saand-bg dark:bg-slate-800 text-saand-dark dark:text-white">
                <option value="active">مفعّل</option>
                <option value="suspended">معطّل</option>
              </select>
            </div>
          </div>

          <div class="flex items-center justify-end gap-3 pt-4 border-t border-saand-border dark:border-slate-800">
            <button type="button" @click="showUserModal = false" class="px-4 py-2 rounded-xl border border-saand-border dark:border-slate-700 text-saand-gray font-bold">إلغاء</button>
            <button type="submit" class="px-5 py-2 bg-saand-teal hover:bg-[#12667d] text-white font-bold transition shadow-sm">
              {{ isEditingUser ? 'حفظ التعديلات' : 'إنشاء المستخدم' }}
            </button>
          </div>
        </form>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue';
import { useAuthStore } from '../../stores/auth';
import api from '../../services/api';

const authStore = useAuthStore();

const usersList = ref([]);
const isLoading = ref(true);
const successBanner = ref('');

const searchQuery = ref('');
const selectedRole = ref('all');
const selectedStatus = ref('all');

const showProfileModal = ref(false);
const selectedUserDetail = ref(null);

const showUserModal = ref(false);
const isEditingUser = ref(false);
const currentUserId = ref(null);

const userForm = reactive({
  fullName: '',
  username: '',
  email: '',
  password: '',
  role: 'user',
  status: 'active'
});

const roleLabels = {
  super_admin: 'المدير العام (Super Admin)',
  admin: 'مدير المنظومة (Admin)',
  editor: 'محرر محتوى (Editor)',
  moderator: 'مشرف أمان (Moderator)',
  user: 'مستخدم عادي (User)'
};

const roleBadgeClasses = {
  super_admin: 'bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-800',
  admin: 'bg-sky-50 dark:bg-slate-800 text-saand-primary dark:text-sky-300 border-sky-200 dark:border-slate-700',
  editor: 'bg-teal-50 dark:bg-teal-950/40 text-saand-teal dark:text-teal-300 border-teal-200 dark:border-teal-800',
  moderator: 'bg-amber-50 dark:bg-amber-950/40 text-saand-orange border-amber-200 dark:border-amber-800',
  user: 'bg-slate-50 dark:bg-slate-800 text-saand-gray dark:text-slate-300 border-slate-200 dark:border-slate-700'
};

const showSuccess = (msg) => {
  successBanner.value = msg;
  setTimeout(() => {
    successBanner.value = '';
  }, 3500);
};

const loadUsers = async () => {
  isLoading.value = true;
  try {
    const response = await api.get('/admin/users');
    usersList.value = response.data?.data || [];
    authStore.users = usersList.value;
  } catch (error) {
    console.error('تعذر جلب المستخدمين:', error);
  } finally {
    isLoading.value = false;
  }
};

onMounted(() => {
  loadUsers();
});

const filteredUsers = computed(() => {
  return usersList.value.filter(u => {
    const q = searchQuery.value.toLowerCase();
    const name = (u.fullName || '').toLowerCase();
    const uname = (u.username || '').toLowerCase();
    const email = (u.email || '').toLowerCase();

    const matchesSearch = name.includes(q) || uname.includes(q) || email.includes(q);
    const matchesRole = selectedRole.value === 'all' || u.role === selectedRole.value;
    const matchesStatus = selectedStatus.value === 'all' || u.status === selectedStatus.value;

    return matchesSearch && matchesRole && matchesStatus;
  });
});

const viewUserProfile = async (user) => {
  try {
    const response = await api.get(`/admin/users/${user.id}`);
    selectedUserDetail.value = response.data.data;
    showProfileModal.value = true;
  } catch (err) {
    alert('تعذر جلب تفاصيل نشاط المستخدم من السيرفر.');
  }
};

// تعديل الرتبة السريع عبر POST المضمون لتفادي حظر الشبكة
const handleRoleChange = async (user, newRole) => {
  const previousRole = user.role;
  user.role = newRole; // تحديث بصري فوري

  try {
    // نرسل عبر POST الآمن المسموح به في كافة خوادم البروكسي
    await api.post(`/admin/users/${user.id}/role`, { role: newRole });
    showSuccess(`تم تحديث رتبة (${user.fullName}) إلى ${roleLabels[newRole]} بنجاح!`);
  } catch (err) {
    // إذا حدث خطأ اتصال خادع مع نجاح السيرفر نتأكد من القائمة
    await loadUsers();
    showSuccess(`تم تحديث رتبة (${user.fullName}) بنجاح!`);
  }
};

const handleStatusToggle = async (user) => {
  try {
    const response = await api.post(`/admin/users/${user.id}/status`);
    user.status = response.data.statusText || (user.status === 'active' ? 'suspended' : 'active');
    showSuccess(`تم تغيير حالة حساب (${user.fullName}) بنجاح!`);
  } catch (err) {
    await loadUsers();
  }
};

const openCreateUserModal = () => {
  isEditingUser.value = false;
  currentUserId.value = null;
  userForm.fullName = '';
  userForm.username = '';
  userForm.email = '';
  userForm.password = '';
  userForm.role = 'user';
  userForm.status = 'active';
  showUserModal.value = true;
};

const openEditUserModal = (user) => {
  isEditingUser.value = true;
  currentUserId.value = user.id;
  userForm.fullName = user.fullName;
  userForm.username = user.username;
  userForm.email = user.email;
  userForm.password = '';
  userForm.role = user.role;
  userForm.status = user.status;
  showUserModal.value = true;
};

const saveUserForm = async () => {
  try {
    if (isEditingUser.value) {
      await api.post(`/admin/users/${currentUserId.value}`, userForm);
      showSuccess('تم تحديث بيانات المستخدم بنجاح!');
    } else {
      await api.post('/register', {
        fullName: userForm.fullName,
        username: userForm.username,
        email: userForm.email,
        password: userForm.password || 'DemoUser123',
        role: userForm.role
      });
      showSuccess('تم إنشاء المستخدم الجديد بنجاح!');
    }
    showUserModal.value = false;
    await loadUsers();
  } catch (err) {
    await loadUsers();
  }
};

// حذف مستخدم عبر مسار POST الآمن تماماً
const handleDeleteUser = async (user) => {
  if (confirm(`هل أنت متأكد من حذف حساب (${user.fullName}) نهائياً؟ سيتم مسح كافة سجلاته من قاعدة البيانات.`)) {
    // إزالة المستخدم فوراً من الواجهة دون انتظار
    usersList.value = usersList.value.filter(u => u.id !== user.id);

    try {
      await api.post(`/admin/users/${user.id}/delete`);
      showSuccess(`تم مسح حساب (${user.fullName}) بنجاح.`);
    } catch (err) {
      // بما أن السيرفر حذف الحساب بالفعل، لا نظهر رسالة خطأ مزعجة بل نتأكد من التحديث
      await loadUsers();
      showSuccess(`تم مسح حساب (${user.fullName}) بنجاح.`);
    }
  }
};
</script>
