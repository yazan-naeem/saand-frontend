<template>
  <div class="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans text-saand-dark dark:text-slate-100 transition-colors duration-200 overflow-x-hidden">

    <!-- 1. القائمة الجانبية -->
    <AdminSidebar
      :is-collapsed="isSidebarCollapsed"
      :is-mobile-open="isMobileSidebarOpen"
      @toggle-collapse="isSidebarCollapsed = !isSidebarCollapsed"
      @close-mobile="isMobileSidebarOpen = false"
    />

    <!-- 2. مساحة المحتوى: على الموبايل تبدأ من pl-0 كاملة، وعلى الكمبيوتر تبتعد عن القائمة حسب طيها -->
    <div
      :class="[
        'flex flex-col min-h-screen transition-all duration-300 w-full min-w-0 max-w-full',
        'pl-0',
        isSidebarCollapsed ? 'lg:pl-20' : 'lg:pl-72'
      ]"
    >
      <!-- الشريط العلوي -->
      <AdminNavbar
        @open-mobile="isMobileSidebarOpen = true"
      />

      <!-- مساحة الصفحات الداخلية -->
      <main class="flex-1 p-3 sm:p-5 lg:p-7 w-full min-w-0 max-w-full overflow-hidden">
        <router-view v-slot="{ Component }">
          <Transition name="page-fade" mode="out-in">
            <component :is="Component" />
          </Transition>
        </router-view>
      </main>

      <!-- تذييل لوحة الإدارة -->
      <footer class="h-14 border-t border-saand-border dark:border-slate-800 px-6 flex items-center justify-between text-[11px] text-saand-gray dark:text-slate-400 bg-white/60 dark:bg-slate-900/60 w-full">
        <div>منصة سَنَد للسلامة والأمن السيبراني © {{ new Date().getFullYear() }}</div>
        <div>إصدار المنظومة: v2.0 Enterprise Admin Panel</div>
      </footer>
    </div>

  </div>
</template>

<script setup>
import { ref } from 'vue';
import AdminSidebar from '../components/admin/AdminSidebar.vue';
import AdminNavbar from '../components/admin/AdminNavbar.vue';

const isSidebarCollapsed = ref(false);
const isMobileSidebarOpen = ref(false);
</script>
