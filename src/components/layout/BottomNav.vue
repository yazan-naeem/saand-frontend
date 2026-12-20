<template>
  <nav class="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-saand-border dark:border-slate-800 transition-colors duration-200 shadow-lg">
    <div class="grid grid-cols-5 h-16">

      <!-- 1. الرئيسية -->
      <router-link
        to="/"
        class="flex flex-col items-center justify-center gap-1 text-[11px] font-bold text-saand-gray dark:text-slate-400 hover:text-saand-teal transition"
        active-class="text-saand-teal dark:text-saand-teal"
      >
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
        <span>الرئيسية</span>
      </router-link>

      <!-- 2. مكتبة المقالات -->
      <router-link
        to="/articles"
        class="flex flex-col items-center justify-center gap-1 text-[11px] font-bold text-saand-gray dark:text-slate-400 hover:text-saand-teal transition"
        active-class="text-saand-teal dark:text-saand-teal"
      >
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
        <span>المكتبة</span>
      </router-link>

      <!-- 3. فحص الروابط -->
      <router-link
        to="/link-checker"
        class="flex flex-col items-center justify-center gap-1 text-[11px] font-bold text-saand-gray dark:text-slate-400 hover:text-saand-teal transition"
        active-class="text-saand-teal dark:text-saand-teal"
      >
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
        </svg>
        <span>فحص الروابط</span>
      </router-link>

      <!-- 4. الاختبارات -->
      <router-link
        to="/quizzes"
        class="flex flex-col items-center justify-center gap-1 text-[11px] font-bold text-saand-gray dark:text-slate-400 hover:text-saand-teal transition"
        active-class="text-saand-teal dark:text-saand-teal"
      >
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <span>الاختبارات</span>
      </router-link>

      <!-- 5. حسابي أو تسجيل الدخول -->
      <router-link
        :to="authStore.isAuthenticated ? '/user/dashboard' : '/login'"
        class="flex flex-col items-center justify-center gap-1 text-[11px] font-bold text-saand-gray dark:text-slate-400 hover:text-saand-teal transition"
        active-class="text-saand-teal dark:text-saand-teal"
      >
        <div v-if="authStore.isAuthenticated && authStore.user?.avatar" class="w-5 h-5 rounded-full overflow-hidden border border-saand-teal">
          <img :src="authStore.user.avatar" class="w-full h-full object-cover" />
        </div>
        <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
        <span>{{ authStore.isAuthenticated ? 'حسابي' : 'دخول' }}</span>
      </router-link>

    </div>
  </nav>
</template>

<script setup>
import { useAuthStore } from '../../stores/auth';

const authStore = useAuthStore();
</script>
