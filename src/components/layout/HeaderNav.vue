<template>
  <header class="sticky top-0 z-50 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-saand-border dark:border-slate-800 transition-colors duration-200">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-20">

        <!-- الشعار -->
        <router-link to="/" class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl bg-saand-dark dark:bg-saand-primary flex items-center justify-center text-white font-black text-xl shadow-md">
            {{ langStore.isRTL ? 'س' : 'S' }}
          </div>
          <div>
            <span class="text-2xl font-black text-saand-dark dark:text-white tracking-tight">
              {{ langStore.isRTL ? 'سَنَد' : 'SAAND' }}
            </span>
            <span class="block text-[10px] text-saand-teal font-semibold tracking-wider uppercase">security portal</span>
          </div>
        </router-link>

        <!-- روابط التنقل للشاشات الكبيرة -->
        <nav class="hidden md:flex items-center gap-6">
          <router-link to="/" class="text-sm font-semibold text-saand-dark dark:text-slate-200 hover:text-saand-primary transition" active-class="text-saand-primary dark:text-saand-teal font-bold">
            {{ langStore.t('nav.home') }}
          </router-link>
          <router-link to="/articles" class="text-sm font-semibold text-saand-dark dark:text-slate-200 hover:text-saand-primary transition" active-class="text-saand-primary dark:text-saand-teal font-bold">
            {{ langStore.t('nav.articles') }}
          </router-link>
          <router-link to="/link-checker" class="text-sm font-semibold text-saand-dark dark:text-slate-200 hover:text-saand-primary transition" active-class="text-saand-primary dark:text-saand-teal font-bold">
            {{ langStore.t('nav.linkChecker') }}
          </router-link>
          <router-link to="/quizzes" class="text-sm font-semibold text-saand-dark dark:text-slate-200 hover:text-saand-primary transition" active-class="text-saand-primary dark:text-saand-teal font-bold">
            {{ langStore.t('nav.quizzes') }}
          </router-link>
          <router-link to="/safety-guide" class="text-sm font-semibold text-saand-dark dark:text-slate-200 hover:text-saand-primary transition" active-class="text-saand-primary dark:text-saand-teal font-bold">
            {{ langStore.t('nav.safetyGuide') }}
          </router-link>
          <router-link to="/sources" class="text-sm font-semibold text-saand-dark dark:text-slate-200 hover:text-saand-primary transition" active-class="text-saand-primary dark:text-saand-teal font-bold">
            {{ langStore.t('nav.sources') }}
          </router-link>
        </nav>

        <!-- أزرار الإجراءات والمستخدم واللغة والوضع الليلي -->
        <div class="hidden md:flex items-center gap-2.5">

          <!-- زر تبديل اللغة (عربي / English) مع عكس الاتجاه RTL/LTR -->
          <button
            @click="langStore.toggleLang"
            class="px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-saand-dark dark:text-slate-100 hover:bg-slate-200 dark:hover:bg-slate-700 font-bold text-xs transition flex items-center gap-1.5"
            :title="langStore.isRTL ? 'Switch to English (LTR)' : 'التحويل إلى العربية (RTL)'"
          >
            <span>🌐</span>
            <span>{{ langStore.isRTL ? 'EN' : 'عربي' }}</span>
          </button>

          <!-- زر تبديل الوضع الليلي -->
          <button
            @click="themeStore.toggleTheme"
            class="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-saand-dark dark:text-amber-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition"
            :title="themeStore.isDark ? 'الوضع النهاري' : 'الوضع الليلي'"
          >
            <svg v-if="themeStore.isDark" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
            <svg v-else class="w-4 h-4 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
          </button>

          <template v-if="authStore.isAuthenticated">
            <router-link
              v-if="authStore.isAdmin"
              to="/admin"
              class="px-3 py-1.5 text-xs bg-saand-dark dark:bg-saand-teal text-white rounded-lg font-bold hover:opacity-90 transition"
            >
              {{ langStore.t('nav.adminDashboard') }}
            </router-link>

            <router-link
              to="/user/dashboard"
              class="flex items-center gap-2 px-3 py-1.5 text-sm bg-saand-bg dark:bg-slate-800 text-saand-dark dark:text-slate-100 rounded-xl font-bold border border-saand-border dark:border-slate-700 hover:border-saand-teal transition"
            >
              <div class="w-7 h-7 rounded-lg overflow-hidden bg-saand-teal text-white flex items-center justify-center text-xs font-bold flex-shrink-0">
                <img
                  v-if="authStore.user?.avatar"
                  :src="authStore.user.avatar"
                  :alt="authStore.user.fullName"
                  class="w-full h-full object-cover"
                />
                <span v-else>{{ authStore.user?.fullName?.charAt(0) || 'U' }}</span>
              </div>
              <span class="max-w-[110px] truncate">{{ authStore.user?.fullName }}</span>
            </router-link>

            <button
              @click="authStore.logout(); $router.push('/')"
              class="text-xs text-saand-gray hover:text-saand-red font-semibold transition"
            >
              {{ langStore.t('nav.logout') }}
            </button>
          </template>
          <template v-else>
            <router-link
              to="/login"
              class="text-xs font-bold text-saand-primary dark:text-saand-teal px-3 py-2 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition"
            >
              {{ langStore.t('nav.login') }}
            </router-link>
            <router-link
              to="/register"
              class="text-xs font-bold bg-saand-primary hover:bg-saand-dark text-white px-3.5 py-2 rounded-xl shadow-sm transition"
            >
              {{ langStore.t('nav.register') }}
            </router-link>
          </template>
        </div>

        <!-- أزرار الموبايل -->
        <div class="flex items-center gap-2 md:hidden">
          <button
            @click="langStore.toggleLang"
            class="px-2 py-1 text-xs font-bold rounded-lg bg-slate-100 dark:bg-slate-800 text-saand-dark dark:text-slate-100"
          >
            {{ langStore.isRTL ? 'EN' : 'عربي' }}
          </button>
          <button
            @click="themeStore.toggleTheme"
            class="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-saand-dark dark:text-amber-400"
          >
            <span v-if="themeStore.isDark">☀️</span>
            <span v-else>🌙</span>
          </button>
          <button @click="mobileMenuOpen = !mobileMenuOpen" class="p-1.5 rounded-lg text-saand-dark dark:text-white hover:bg-slate-100 dark:hover:bg-slate-800">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          </button>
        </div>
      </div>

      <!-- قائمة الموبايل -->
      <div v-if="mobileMenuOpen" class="md:hidden py-4 border-t border-saand-border dark:border-slate-800 flex flex-col gap-3">
        <router-link @click="mobileMenuOpen = false" to="/" class="py-2 px-3 rounded-lg text-sm font-semibold dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800">{{ langStore.t('nav.home') }}</router-link>
        <router-link @click="mobileMenuOpen = false" to="/articles" class="py-2 px-3 rounded-lg text-sm font-semibold dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800">{{ langStore.t('nav.articles') }}</router-link>
        <router-link @click="mobileMenuOpen = false" to="/link-checker" class="py-2 px-3 rounded-lg text-sm font-semibold dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800">{{ langStore.t('nav.linkChecker') }}</router-link>
        <router-link @click="mobileMenuOpen = false" to="/quizzes" class="py-2 px-3 rounded-lg text-sm font-semibold dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800">{{ langStore.t('nav.quizzes') }}</router-link>
        <router-link @click="mobileMenuOpen = false" to="/safety-guide" class="py-2 px-3 rounded-lg text-sm font-semibold dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800">{{ langStore.t('nav.safetyGuide') }}</router-link>
        <router-link @click="mobileMenuOpen = false" to="/sources" class="py-2 px-3 rounded-lg text-sm font-semibold dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800">{{ langStore.t('nav.sources') }}</router-link>

        <div class="pt-3 border-t border-saand-border dark:border-slate-800 flex flex-col gap-2">
          <template v-if="authStore.isAuthenticated">
            <router-link @click="mobileMenuOpen = false" to="/user/dashboard" class="flex items-center gap-2 py-2 px-3 text-sm font-bold text-saand-teal">
              <span>{{ langStore.t('nav.profile') }}</span>
            </router-link>
            <button @click="authStore.logout(); mobileMenuOpen = false; $router.push('/')" class="text-start py-2 px-3 text-sm font-bold text-saand-red">
              {{ langStore.t('nav.logout') }}
            </button>
          </template>
          <template v-else>
            <router-link @click="mobileMenuOpen = false" to="/login" class="py-2 px-3 text-sm font-bold text-saand-primary dark:text-saand-teal">
              {{ langStore.t('nav.login') }}
            </router-link>
            <router-link @click="mobileMenuOpen = false" to="/register" class="py-2 px-3 text-sm font-bold bg-saand-primary text-white rounded-xl text-center">
              {{ langStore.t('nav.register') }}
            </router-link>
          </template>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref } from 'vue';
import { useAuthStore } from '../../stores/auth';
import { useThemeStore } from '../../stores/theme';
import { useLangStore } from '../../stores/lang';

const authStore = useAuthStore();
const themeStore = useThemeStore();
const langStore = useLangStore();
const mobileMenuOpen = ref(false);
</script>
