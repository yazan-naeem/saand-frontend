<template>
  <header class="h-20 sticky top-0 z-30 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-saand-border dark:border-slate-800 px-4 sm:px-8 flex items-center justify-between transition-colors">
    <div class="flex items-center gap-4">
      <button
        @click="$emit('open-mobile')"
        class="lg:hidden p-2 rounded-xl text-saand-dark dark:text-white bg-slate-100 dark:bg-slate-800"
      >
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      <div class="hidden sm:flex items-center gap-2 text-xs font-semibold">
        <router-link to="/admin" class="text-saand-gray dark:text-slate-400 hover:text-saand-primary">لوحة الإدارة</router-link>
        <span class="text-slate-300 dark:text-slate-700">/</span>
        <span class="text-saand-dark dark:text-white font-bold">{{ currentSectionTitle }}</span>
      </div>
    </div>

    <div class="flex items-center gap-3">
      <!-- تبديل السمة -->
      <button
        @click="themeStore.toggleTheme"
        class="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-saand-dark dark:text-amber-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition"
      >
        <span v-if="themeStore.isDark">☀️</span>
        <span v-else>🌙</span>
      </button>

      <!-- المسؤول -->
      <div class="flex items-center gap-3 ps-3 border-s border-saand-border dark:border-slate-800">
        <div class="w-10 h-10 rounded-xl overflow-hidden bg-saand-teal/20 border border-saand-teal/40 flex items-center justify-center text-sm font-black text-saand-teal flex-shrink-0">
          <img v-if="authStore.user?.avatar" :src="authStore.user.avatar" class="w-full h-full object-cover" />
          <span v-else>{{ authStore.user?.fullName?.charAt(0) || 'م' }}</span>
        </div>
        <div class="hidden md:block text-start">
          <div class="text-xs font-bold text-saand-dark dark:text-white max-w-[130px] truncate">
            {{ authStore.user?.fullName }}
          </div>
          <div class="text-[10px] text-saand-teal font-semibold uppercase">
            {{ authStore.userRole === 'admin' ? 'مدير النظام (Admin)' : 'مشرف المنصة' }}
          </div>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { useAuthStore } from '../../stores/auth';
import { useThemeStore } from '../../stores/theme';

defineEmits(['open-mobile']);

const route = useRoute();
const authStore = useAuthStore();
const themeStore = useThemeStore();

const currentSectionTitle = computed(() => {
  if (route.path.includes('content')) return 'إدارة المحتوى والمقالات';
  if (route.path.includes('users')) return 'إدارة المستخدمين والأدوار';
  if (route.path.includes('quizzes')) return 'إدارة الاختبارات والأسئلة';
  if (route.path.includes('security')) return 'مركز الأمن وسجلات الأنشطة';
  if (route.path.includes('reports')) return 'إدارة البلاغات ومكافحة الاحتيال';
  if (route.path.includes('analytics')) return 'التحليلات والتقارير المتقدمة';
  if (route.path.includes('notifications')) return 'إدارة الإشعارات';
  if (route.path.includes('settings')) return 'إعدادات المنصة والأمان';
  return 'لوحة المعلومات الرئيسية';
});
</script>
