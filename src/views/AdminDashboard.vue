<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
    <!-- رأس لوحة الإدارة -->
    <div
      class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-saand-border dark:border-slate-800 pb-6"
    >
      <div>
        <div class="flex items-center gap-2">
          <h1 class="text-2xl sm:text-3xl font-black text-saand-dark dark:text-white">
            لوحة إدارة منصة سند
          </h1>
          <span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-saand-primary text-white"
            >إصدار التحكم المتصل بقاعدة البيانات</span
          >
        </div>
        <p class="text-xs text-saand-gray dark:text-slate-400 mt-1">
          إدارة المستخدمين، الصلاحيات، المقالات، والتصنيفات متصلة بـ Laravel API.
        </p>
      </div>

      <div class="flex items-center gap-3">
        <button
          v-if="adminTab === 'users'"
          @click="openUserModal = true"
          class="px-4 py-2.5 bg-saand-teal hover:bg-[#12667d] text-white rounded-xl text-xs font-bold shadow transition flex items-center gap-1.5"
        >
          <span>👤➕</span>
          <span>إضافة مستخدم جديد</span>
        </button>
        <button
          v-else
          @click="openArticleModal = true"
          class="px-4 py-2.5 bg-saand-teal hover:bg-[#12667d] text-white rounded-xl text-xs font-bold shadow transition flex items-center gap-1.5"
        >
          <span>➕</span>
          <span>إضافة مقال جديد</span>
        </button>
        <router-link
          to="/"
          class="px-3 py-2 bg-white dark:bg-slate-800 border border-saand-border dark:border-slate-700 text-saand-dark dark:text-slate-200 rounded-xl text-xs font-bold hover:bg-slate-50 transition"
        >
          معاينة الموقع ←
        </router-link>
      </div>
    </div>

    <!-- بطاقات الإحصائيات الحية المجلوبة من السيرفر -->
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
      <div
        class="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-saand-border dark:border-slate-800 shadow-sm"
      >
        <div class="text-xs text-saand-gray dark:text-slate-400 font-bold">
          إجمالي الحسابات المسجلة
        </div>
        <div class="text-3xl font-black text-saand-dark dark:text-white mt-2">
          {{ stats.usersCount }}
        </div>
        <div class="text-[11px] text-saand-green mt-1">● في قاعدة بيانات MySQL</div>
      </div>

      <div
        class="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-saand-border dark:border-slate-800 shadow-sm"
      >
        <div class="text-xs text-saand-gray dark:text-slate-400 font-bold">إجمالي المقالات</div>
        <div class="text-3xl font-black text-saand-primary dark:text-sky-400 mt-2">
          {{ stats.articlesCount }}
        </div>
        <div class="text-[11px] text-saand-teal mt-1">مقالات منشورة بالمكتبة</div>
      </div>

      <div
        class="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-saand-border dark:border-slate-800 shadow-sm"
      >
        <div class="text-xs text-saand-gray dark:text-slate-400 font-bold">التصنيفات الأمنية</div>
        <div class="text-3xl font-black text-saand-teal mt-2">{{ stats.categoriesCount }}</div>
        <div class="text-[11px] text-saand-gray dark:text-slate-400 mt-1">مسارات توعوية نشطة</div>
      </div>

      <div
        class="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-saand-border dark:border-slate-800 shadow-sm"
      >
        <div class="text-xs text-saand-gray dark:text-slate-400 font-bold">الاختبارات النشطة</div>
        <div class="text-3xl font-black text-saand-orange mt-2">{{ stats.quizzesCount }}</div>
        <div class="text-[11px] text-saand-orange mt-1">اختبارات تفاعلية جاهزة</div>
      </div>
    </div>

    <!-- التبويبات الرئيسية -->
    <div class="space-y-6">
      <div
        class="flex items-center gap-2 border-b border-saand-border dark:border-slate-800 pb-3 text-xs overflow-x-auto"
      >
        <button
          @click="adminTab = 'users'"
          :class="[
            'px-5 py-2.5 rounded-xl font-bold transition flex items-center gap-2 whitespace-nowrap',
            adminTab === 'users'
              ? 'bg-saand-primary text-white shadow'
              : 'text-saand-gray dark:text-slate-400 hover:text-saand-dark dark:hover:text-white',
          ]"
        >
          <span>👥 إدارة المستخدمين والحسابات</span>
          <span class="bg-white/20 px-2 py-0.5 rounded-full text-[10px]">{{
            authStore.users.length
          }}</span>
        </button>

        <button
          @click="adminTab = 'articles'"
          :class="[
            'px-5 py-2.5 rounded-xl font-bold transition whitespace-nowrap',
            adminTab === 'articles'
              ? 'bg-saand-primary text-white shadow'
              : 'text-saand-gray dark:text-slate-400 hover:text-saand-dark dark:hover:text-white',
          ]"
        >
          📰 إدارة المقالات ({{ contentStore.articles.length }})
        </button>

        <button
          @click="adminTab = 'categories'"
          :class="[
            'px-5 py-2.5 rounded-xl font-bold transition whitespace-nowrap',
            adminTab === 'categories'
              ? 'bg-saand-primary text-white shadow'
              : 'text-saand-gray dark:text-slate-400 hover:text-saand-dark dark:hover:text-white',
          ]"
        >
          🏷️ إدارة التصنيفات ({{ contentStore.categories.length }})
        </button>

        <button
          @click="adminTab = 'reports'"
          :class="[
            'px-5 py-2.5 rounded-xl font-bold transition whitespace-nowrap',
            adminTab === 'reports'
              ? 'bg-saand-primary text-white shadow'
              : 'text-saand-gray dark:text-slate-400 hover:text-saand-dark dark:hover:text-white',
          ]"
        >
          ⚠️ مراجعة البلاغات ({{ reports.length }})
        </button>
      </div>

      <!-- حالة التحميل -->
      <div
        v-if="isLoading"
        class="p-12 text-center text-xs text-saand-teal font-bold animate-pulse"
      >
        ⏳ جارِ مزامنة بيانات لوحة الإدارة من قاعدة البيانات...
      </div>

      <!-- ================== تبويب 1: إدارة المستخدمين والحسابات ================== -->
      <div
        v-else-if="adminTab === 'users'"
        class="bg-white dark:bg-slate-900 rounded-2xl border border-saand-border dark:border-slate-800 overflow-hidden shadow-sm space-y-4"
      >
        <div
          class="p-4 border-b border-saand-border dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <div class="relative w-full sm:w-80">
            <input
              v-model="userSearchQuery"
              type="text"
              placeholder="بحث بالاسم، اسم المستخدم، أو البريد..."
              class="w-full pl-3 pr-9 py-2 bg-saand-bg dark:bg-slate-800 text-saand-dark dark:text-white rounded-xl border border-saand-border dark:border-slate-700 text-xs focus:outline-none focus:ring-2 focus:ring-saand-primary"
            />
            <span class="absolute right-3 top-2.5 text-saand-gray text-xs">🔍</span>
          </div>

          <div class="flex items-center gap-3 w-full sm:w-auto">
            <select
              v-model="selectedRoleFilter"
              class="py-2 px-3 bg-saand-bg dark:bg-slate-800 text-saand-dark dark:text-white rounded-xl border border-saand-border dark:border-slate-700 text-xs focus:outline-none"
            >
              <option value="all">كافة الصلاحيات (الكل)</option>
              <option value="admin">مدير (Admin)</option>
              <option value="moderator">مشرف (Moderator)</option>
              <option value="user">مستخدم عادي (User)</option>
            </select>

            <span class="text-xs text-saand-gray dark:text-slate-400 whitespace-nowrap font-bold">
              عرض {{ filteredUsers.length }} من {{ authStore.users.length }}
            </span>
          </div>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-right text-xs">
            <thead
              class="bg-saand-bg dark:bg-slate-800 text-saand-gray dark:text-slate-300 font-bold border-b border-saand-border dark:border-slate-700"
            >
              <tr>
                <th class="p-4">المستخدم</th>
                <th class="p-4">البريد الإلكتروني</th>
                <th class="p-4">تاريخ التسجيل</th>
                <th class="p-4">الدور / الصلاحية</th>
                <th class="p-4">الحالة</th>
                <th class="p-4 text-center">الإجراءات والتحكم</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-saand-border dark:divide-slate-800">
              <tr
                v-for="u in filteredUsers"
                :key="u.id"
                class="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition"
              >
                <td class="p-4">
                  <div class="flex items-center gap-3">
                    <div
                      class="w-9 h-9 rounded-xl overflow-hidden bg-saand-teal/10 text-saand-teal font-bold flex items-center justify-center text-xs flex-shrink-0 border border-slate-200 dark:border-slate-700"
                    >
                      <img
                        v-if="u.avatar"
                        :src="u.avatar"
                        :alt="u.fullName"
                        class="w-full h-full object-cover"
                      />
                      <span v-else>{{ u.fullName?.charAt(0) || 'م' }}</span>
                    </div>
                    <div>
                      <div class="font-bold text-saand-dark dark:text-white">{{ u.fullName }}</div>
                      <div class="text-[11px] text-saand-gray dark:text-slate-400 font-mono">
                        @{{ u.username }}
                      </div>
                    </div>
                  </div>
                </td>

                <td class="p-4 font-mono text-saand-gray dark:text-slate-300">{{ u.email }}</td>
                <td class="p-4 text-saand-gray dark:text-slate-400">{{ u.createdAt }}</td>

                <td class="p-4">
                  <select
                    :value="u.role"
                    @change="authStore.updateUserRole(u.id, $event.target.value)"
                    :disabled="u.id === authStore.user?.id"
                    :class="[
                      'px-2.5 py-1 rounded-lg text-xs font-bold border focus:outline-none transition',
                      u.role === 'admin'
                        ? 'bg-sky-50 dark:bg-slate-800 text-saand-dark dark:text-sky-300 border-sky-200 dark:border-slate-700'
                        : u.role === 'moderator'
                          ? 'bg-amber-50 dark:bg-slate-800 text-saand-orange border-amber-200 dark:border-slate-700'
                          : 'bg-slate-50 dark:bg-slate-800 text-saand-gray dark:text-slate-300 border-slate-200 dark:border-slate-700',
                    ]"
                  >
                    <option value="user">مستخدم عادي</option>
                    <option value="moderator">مشرف محتوى</option>
                    <option value="admin">مدير عام</option>
                  </select>
                </td>

                <td class="p-4">
                  <button
                    @click="authStore.toggleUserStatus(u.id)"
                    :disabled="u.id === authStore.user?.id"
                    :class="[
                      'px-3 py-1 rounded-full text-[11px] font-bold border inline-flex items-center gap-1.5 transition',
                      u.status === 'active'
                        ? 'bg-emerald-50 dark:bg-emerald-950/40 text-saand-green border-emerald-200 dark:border-emerald-800 hover:bg-emerald-100'
                        : 'bg-red-50 dark:bg-red-950/40 text-saand-red border-red-200 dark:border-red-800 hover:bg-red-100',
                    ]"
                  >
                    <span
                      class="w-1.5 h-1.5 rounded-full"
                      :class="u.status === 'active' ? 'bg-saand-green' : 'bg-saand-red'"
                    ></span>
                    <span>{{ u.status === 'active' ? 'مفعّل' : 'معطّل' }}</span>
                  </button>
                </td>

                <td class="p-4 text-center">
                  <button
                    v-if="u.id !== authStore.user?.id"
                    @click="confirmDeleteUser(u)"
                    class="px-2.5 py-1 text-saand-red hover:bg-red-50 dark:hover:bg-red-950/40 rounded-lg text-xs font-bold transition"
                  >
                    حذف الحساب
                  </button>
                  <span v-else class="text-[11px] text-saand-gray italic">حسابك الحالي</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div v-if="filteredUsers.length === 0" class="p-10 text-center text-xs text-saand-gray">
          لم يتم العثور على أي مستخدمين يطابقون شروط البحث.
        </div>
      </div>

      <!-- ================== تبويب 2: إدارة المقالات ================== -->
      <div
        v-else-if="adminTab === 'articles'"
        class="bg-white dark:bg-slate-900 rounded-2xl border border-saand-border dark:border-slate-800 overflow-hidden shadow-sm"
      >
        <div class="overflow-x-auto">
          <table class="w-full text-right text-xs">
            <thead
              class="bg-saand-bg dark:bg-slate-800 text-saand-gray dark:text-slate-300 font-bold border-b border-saand-border dark:border-slate-700"
            >
              <tr>
                <th class="p-4">العنوان</th>
                <th class="p-4">التصنيف</th>
                <th class="p-4">الكاتب</th>
                <th class="p-4">تاريخ النشر</th>
                <th class="p-4 text-center">إجراءات</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-saand-border dark:divide-slate-800">
              <tr
                v-for="item in contentStore.articles"
                :key="item.id"
                class="hover:bg-slate-50 dark:hover:bg-slate-800/50"
              >
                <td class="p-4 font-bold text-saand-dark dark:text-white max-w-xs truncate">
                  {{ item.title }}
                </td>
                <td class="p-4 text-saand-gray dark:text-slate-400">{{ item.categoryName }}</td>
                <td class="p-4 text-saand-gray dark:text-slate-400">{{ item.author }}</td>
                <td class="p-4 text-saand-gray dark:text-slate-400">{{ item.publishedAt }}</td>
                <td class="p-4 text-center space-x-2 space-x-reverse">
                  <router-link
                    :to="`/articles/${item.slug}`"
                    class="text-saand-teal font-bold hover:underline"
                    >معاينة</router-link
                  >
                  <button
                    @click="deleteArticle(item.id)"
                    class="text-saand-red font-bold hover:underline mr-3"
                  >
                    حذف
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- ================== تبويب 3: التصنيفات ================== -->
      <div v-else-if="adminTab === 'categories'" class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div
          v-for="cat in contentStore.categories"
          :key="cat.id"
          class="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-saand-border dark:border-slate-800 space-y-2"
        >
          <div class="flex items-center justify-between">
            <h4 class="text-sm font-bold text-saand-dark dark:text-white">{{ cat.name }}</h4>
            <span class="text-xs text-saand-teal font-mono">ID: {{ cat.id }}</span>
          </div>
          <p class="text-xs text-saand-gray dark:text-slate-400 leading-relaxed">
            {{ cat.description }}
          </p>
          <div class="pt-2 text-[11px] text-saand-teal font-semibold">
            المقالات المرتبطة: {{ cat.articlesCount || 0 }}
          </div>
        </div>
      </div>

      <!-- ================== تبويب 4: البلاغات ================== -->
      <div v-else-if="adminTab === 'reports'" class="space-y-4">
        <div v-if="reports.length > 0">
          <div
            v-for="rep in reports"
            :key="rep.id"
            class="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-saand-border dark:border-slate-800 flex items-start justify-between"
          >
            <div>
              <span
                class="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-50 text-saand-orange"
                >{{ rep.type }}</span
              >
              <h4 class="text-xs font-bold text-saand-dark dark:text-white mt-1">
                {{ rep.subject }}
              </h4>
              <p class="text-xs text-saand-gray dark:text-slate-400 mt-1">{{ rep.details }}</p>
            </div>
            <button
              @click="dismissReport(rep.id)"
              class="px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-lg text-xs font-bold hover:bg-slate-200"
            >
              إغلاق البلاغ
            </button>
          </div>
        </div>
        <div
          v-else
          class="p-10 text-center text-xs text-saand-gray bg-white dark:bg-slate-900 rounded-2xl border border-saand-border dark:border-slate-800"
        >
          لا توجد بلاغات معلقة جديدة حالياً.
        </div>
      </div>
    </div>

    <!-- نافذة إضافة مستخدم -->
    <div
      v-if="openUserModal"
      class="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div class="bg-white dark:bg-slate-900 rounded-3xl max-w-md w-full p-6 sm:p-8 space-y-4">
        <div
          class="flex items-center justify-between border-b border-saand-border dark:border-slate-800 pb-3"
        >
          <h3 class="text-sm font-bold text-saand-dark dark:text-white">إضافة حساب مستخدم جديد</h3>
          <button
            @click="openUserModal = false"
            class="text-saand-gray hover:text-saand-dark text-lg font-bold"
          >
            ✕
          </button>
        </div>
        <form @submit.prevent="handleCreateUser" class="space-y-3 text-xs">
          <div>
            <label class="block font-bold mb-1">الاسم الكامل:</label>
            <input
              v-model="newUserForm.fullName"
              required
              type="text"
              class="w-full px-3 py-2 rounded-xl border bg-saand-bg dark:bg-slate-800"
            />
          </div>
          <div>
            <label class="block font-bold mb-1">اسم المستخدم:</label>
            <input
              v-model="newUserForm.username"
              required
              type="text"
              class="w-full px-3 py-2 rounded-xl border bg-saand-bg dark:bg-slate-800"
            />
          </div>
          <div>
            <label class="block font-bold mb-1">البريد الإلكتروني:</label>
            <input
              v-model="newUserForm.email"
              required
              type="email"
              class="w-full px-3 py-2 rounded-xl border bg-saand-bg dark:bg-slate-800"
            />
          </div>
          <div>
            <label class="block font-bold mb-1">صلاحية الحساب:</label>
            <select
              v-model="newUserForm.role"
              class="w-full px-3 py-2 rounded-xl border bg-saand-bg dark:bg-slate-800"
            >
              <option value="user">مستخدم عادي (User)</option>
              <option value="moderator">مشرف محتوى (Moderator)</option>
              <option value="admin">مدير عام (Admin)</option>
            </select>
          </div>
          <div class="flex justify-end gap-3 pt-3">
            <button
              type="button"
              @click="openUserModal = false"
              class="px-4 py-2 border rounded-xl"
            >
              إلغاء
            </button>
            <button type="submit" class="px-5 py-2 bg-saand-teal text-white rounded-xl font-bold">
              إنشاء الحساب
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- نافذة إضافة مقال -->
    <div
      v-if="openArticleModal"
      class="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div class="bg-white dark:bg-slate-900 rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-4">
        <div
          class="flex items-center justify-between border-b border-saand-border dark:border-slate-800 pb-3"
        >
          <h3 class="text-sm font-bold text-saand-dark dark:text-white">إضافة مقال جديد</h3>
          <button
            @click="openArticleModal = false"
            class="text-saand-gray hover:text-saand-dark text-lg font-bold"
          >
            ✕
          </button>
        </div>
        <form @submit.prevent="handleCreateArticle" class="space-y-3 text-xs">
          <input
            v-model="newArticle.title"
            required
            placeholder="عنوان المقال"
            class="w-full p-2.5 rounded-xl border bg-saand-bg dark:bg-slate-800"
          />
          <select
            v-model="newArticle.categoryId"
            class="w-full p-2.5 rounded-xl border bg-saand-bg dark:bg-slate-800"
          >
            <option v-for="c in contentStore.categories" :key="c.id" :value="c.id">
              {{ c.name }}
            </option>
          </select>
          <textarea
            v-model="newArticle.description"
            rows="2"
            placeholder="وصف موجز للمقال"
            class="w-full p-2.5 rounded-xl border bg-saand-bg dark:bg-slate-800"
          ></textarea>
          <textarea
            v-model="newArticle.content"
            rows="5"
            placeholder="المحتوى الكامل للمقال"
            class="w-full p-2.5 rounded-xl border bg-saand-bg dark:bg-slate-800"
          ></textarea>
          <div class="flex justify-end gap-3 pt-3">
            <button
              type="button"
              @click="openArticleModal = false"
              class="px-4 py-2 border rounded-xl"
            >
              إلغاء
            </button>
            <button type="submit" class="px-5 py-2 bg-saand-teal text-white rounded-xl font-bold">
              نشر المقال
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { useAuthStore } from '../stores/auth'
import { useContentStore } from '../stores/content'
import api from '../services/api'

const authStore = useAuthStore()
const contentStore = useContentStore()

const adminTab = ref('users')
const userSearchQuery = ref('')
const selectedRoleFilter = ref('all')
const isLoading = ref(true)

const openUserModal = ref(false)
const openArticleModal = ref(false)

const stats = reactive({
  usersCount: 0,
  articlesCount: 0,
  categoriesCount: 0,
  quizzesCount: 0,
})

const reports = ref([])

const newUserForm = reactive({
  fullName: '',
  username: '',
  email: '',
  role: 'user',
})

const newArticle = reactive({
  title: '',
  description: '',
  content: '',
  categoryId: 1,
  readTime: '4 دقائق',
})

// جلب كل بيانات لوحة الإدارة من السيرفر مباشرة
const loadAdminData = async () => {
  isLoading.value = true
  try {
    // 1. جلب الإحصائيات العامة
    const statsRes = await api.get('/admin/stats')
    if (statsRes.data?.data) {
      Object.assign(stats, statsRes.data.data)
    }

    // 2. جلب المستخدمين والمقالات والتصنيفات والبلاغات معاً
    await Promise.all([
      authStore.fetchAdminUsers(),
      contentStore.fetchArticles(),
      contentStore.fetchCategories(),
      fetchReports(),
    ])

    // مزامنة الأرقام
    stats.usersCount = authStore.users.length
    stats.articlesCount = contentStore.articles.length
    stats.categoriesCount = contentStore.categories.length
  } catch (error) {
    console.error('خطأ في جلب بيانات الإدارة:', error)
  } finally {
    isLoading.value = false
  }
}

const fetchReports = async () => {
  try {
    const res = await api.get('/admin/reports')
    reports.value = res.data.data || []
  } catch (e) {
    reports.value = []
  }
}

onMounted(() => {
  loadAdminData()
})

const filteredUsers = computed(() => {
  return authStore.users.filter((u) => {
    const search = userSearchQuery.value.toLowerCase()
    const name = (u.fullName || '').toLowerCase()
    const uname = (u.username || '').toLowerCase()
    const email = (u.email || '').toLowerCase()

    const matchesSearch = name.includes(search) || uname.includes(search) || email.includes(search)
    const matchesRole = selectedRoleFilter.value === 'all' || u.role === selectedRoleFilter.value

    return matchesSearch && matchesRole
  })
})

const handleCreateUser = async () => {
  try {
    await api.post('/register', {
      fullName: newUserForm.fullName,
      username: newUserForm.username,
      email: newUserForm.email,
      password: 'DemoUser123',
    })
    await authStore.fetchAdminUsers()
    stats.usersCount = authStore.users.length
    openUserModal.value = false
    alert('تم إنشاء المستخدم بنجاح! كلمة مروره الافتراضية: DemoUser123')
  } catch (err) {
    alert(err.response?.data?.message || 'فشل إنشاء المستخدم')
  }
}

const confirmDeleteUser = async (targetUser) => {
  if (confirm(`هل أنت متأكد من حذف حساب (${targetUser.fullName}) نهائياً؟`)) {
    await authStore.deleteUser(targetUser.id)
    stats.usersCount = authStore.users.length
  }
}

const deleteArticle = async (id) => {
  if (confirm('هل أنت متأكد من حذف هذا المقال من المنصة؟')) {
    await contentStore.deleteArticle(id)
    stats.articlesCount = contentStore.articles.length
  }
}

const handleCreateArticle = async () => {
  try {
    await contentStore.addArticle({
      title: newArticle.title,
      categoryId: newArticle.categoryId,
      description: newArticle.description,
      content: newArticle.content,
      readTime: newArticle.readTime,
    })
    stats.articlesCount = contentStore.articles.length
    openArticleModal.value = false
    newArticle.title = ''
    newArticle.description = ''
    newArticle.content = ''
    alert('تم نشر المقال بنجاح في قاعدة البيانات!')
  } catch (err) {
    alert('فشل نشر المقال')
  }
}
const dismissReport = async (id) => {
  try {
    await api.put(`/admin/reports/${id}/dismiss`)
    reports.value = reports.value.filter((r) => r.id !== id)
  } catch (e) {
    alert('تعذر إغلاق البلاغ')
  }
}
</script>
