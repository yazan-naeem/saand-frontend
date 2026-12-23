<template>
  <header class="h-20 sticky top-0 z-30 w-full bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-saand-border dark:border-slate-800 px-4 sm:px-6 lg:px-8 flex items-center justify-between transition-colors">

    <!-- زر فتح القائمة للموبايل ومسار التصفح -->
    <div class="flex items-center gap-3 sm:gap-4 overflow-hidden">
      <button
        @click="$emit('open-mobile')"
        class="lg:hidden p-2 rounded-xl text-saand-dark dark:text-white bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 transition flex-shrink-0"
        title="فتح القائمة"
      >
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      <!-- مسار التنقل (Breadcrumbs) -->
      <div class="hidden sm:flex items-center gap-2 text-xs font-semibold truncate">
        <router-link to="/admin" class="text-saand-gray dark:text-slate-400 hover:text-saand-primary flex-shrink-0">لوحة الإدارة</router-link>
        <span class="text-slate-300 dark:text-slate-700">/</span>
        <span class="text-saand-dark dark:text-white font-bold truncate">{{ currentSectionTitle }}</span>
      </div>
    </div>

    <!-- أزرار الإجراءات: الوضع الليلي، الإشعارات، والمسؤول -->
    <div class="flex items-center gap-2 sm:gap-3 flex-shrink-0">

      <!-- تبديل الوضع الليلي -->
      <button
        @click="themeStore.toggleTheme"
        class="p-2 sm:p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-saand-dark dark:text-amber-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition"
        :title="themeStore.isDark ? 'الوضع النهاري' : 'الوضع الليلي'"
      >
        <svg v-if="themeStore.isDark" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
        <svg v-else class="w-5 h-5 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
        </svg>
      </button>

      <!-- جرس الإشعارات والقائمة المنبثقة المحمية -->
      <div class="relative">
        <button
          @click="toggleNotifications"
          class="relative p-2 sm:p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-saand-dark dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition"
        >
          <span class="text-base">🔔</span>
          <span v-if="unreadCount > 0" class="absolute top-1.5 end-1.5 w-2 h-2 rounded-full bg-saand-red animate-pulse"></span>
        </button>

        <div
          v-if="showNotifications"
          class="absolute start-0 sm:end-0 mt-3 w-72 sm:w-80 bg-white dark:bg-slate-900 rounded-3xl border border-saand-border dark:border-slate-800 shadow-2xl p-4 z-50 space-y-3"
        >
          <div class="flex items-center justify-between border-b border-saand-border dark:border-slate-800 pb-2">
            <span class="text-xs font-bold text-saand-dark dark:text-white">الإشعارات والتعاميم</span>
            <span class="text-[10px] text-saand-teal font-bold font-mono">{{ liveNotifications.length }} إشعار</span>
          </div>

          <div v-if="liveNotifications.length > 0" class="space-y-2 text-xs max-h-64 overflow-y-auto">
            <div
              v-for="item in liveNotifications.slice(0, 4)"
              :key="item.id"
              class="p-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-100 dark:border-slate-700 space-y-1"
            >
              <div class="flex items-center justify-between font-bold text-saand-dark dark:text-white truncate">{{ item.title }}</div>
              <div class="text-[11px] text-saand-gray dark:text-slate-400 line-clamp-2 leading-relaxed">{{ item.message }}</div>
            </div>
          </div>
          <div v-else class="p-4 text-center text-xs text-saand-gray">لا توجد إشعارات حالياً.</div>

          <div class="pt-2 border-t border-saand-border dark:border-slate-800 text-center">
            <router-link
              to="/admin/notifications"
              @click="showNotifications = false"
              class="text-xs font-bold text-saand-teal hover:underline"
            >
              فتح مركز الإشعارات ←
            </router-link>
          </div>
        </div>
      </div>

      <!-- حساب المسؤول -->
      <div class="flex items-center gap-2.5 ps-2 sm:ps-3 border-s border-saand-border dark:border-slate-800">
        <div class="w-9 h-9 sm:w-10 sm:h-10 rounded-xl overflow-hidden bg-saand-teal/20 border border-saand-teal/40 flex items-center justify-center text-sm font-black text-saand-teal flex-shrink-0">
          <img v-if="authStore.user?.avatar" :src="authStore.user.avatar" class="w-full h-full object-cover" />
          <span v-else>{{ authStore.user?.fullName?.charAt(0) || 'م' }}</span>
        </div>
        <div class="hidden md:block text-start">
          <div class="text-xs font-bold text-saand-dark dark:text-white max-w-[120px] truncate">
            {{ authStore.user?.fullName }}
          </div>
          <div class="text-[10px] text-saand-teal font-semibold uppercase">
            {{ authStore.userRole === 'admin' ? 'مدير (Admin)' : 'مشرف' }}
          </div>
        </div>
      </div>

    </div>
  </header>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { useAuthStore } from '../../stores/auth';
import { useThemeStore } from '../../stores/theme';
import api from '../../services/api';

defineEmits(['open-mobile']);

const route = useRoute();
const authStore = useAuthStore();
const themeStore = useThemeStore();

const showNotifications = ref(false);
const liveNotifications = ref([]);

const unreadCount = computed(() => liveNotifications.value.filter(n => !n.isRead).length);

const fetchNavNotifications = async () => {
  try {
    const res = await api.get('/admin/notifications');
    liveNotifications.value = res.data.data || [];
  } catch (err) {}
};

onMounted(() => {
  fetchNavNotifications();
});

const toggleNotifications = () => {
  showNotifications.value = !showNotifications.value;
  if (showNotifications.value) {
    fetchNavNotifications();
  }
};

const currentSectionTitle = computed(() => {
  if (route.path.includes('content')) return 'إدارة المحتوى والمقالات';
  if (route.path.includes('users')) return 'إدارة المستخدمين والأدوار';
  if (route.path.includes('quizzes')) return 'إدارة الاختبارات والأسئلة';
  if (route.path.includes('security')) return 'مركز الأمن وسجلات الأنشطة';
  if (route.path.includes('reports')) return 'إدارة البلاغات ومكافحة الاحتيال';
  if (route.path.includes('analytics')) return 'التحليلات والتقارير المتقدمة';
  if (route.path.includes('notifications')) return 'إدارة الإشعارات والتعاميم';
  if (route.path.includes('settings')) return 'إعدادات المنصة والأمان';
  return 'لوحة المعلومات الرئيسية';
});
</script>
