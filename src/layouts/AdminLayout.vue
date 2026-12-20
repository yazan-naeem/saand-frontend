<template>
  <div class="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans transition-colors duration-200">

    <!-- الشريط الجانبي الإداري -->
    <AdminSidebar
      :is-collapsed="isSidebarCollapsed"
      :is-mobile-open="isMobileSidebarOpen"
      @toggle-collapse="isSidebarCollapsed = !isSidebarCollapsed"
      @close-mobile="isMobileSidebarOpen = false"
    />

    <!-- المساحة التنفيذية -->
    <div
      :class="[
        'flex flex-col min-h-screen transition-all duration-300',
        isSidebarCollapsed ? 'lg:pe-20' : 'lg:pe-72'
      ]"
    >
      <!-- الشريط العلوي -->
      <AdminNavbar
        @open-mobile="isMobileSidebarOpen = true"
      />

      <!-- مساحة الصفحات الإدارية الداخلية -->
      <main class="flex-1 p-4 sm:p-8">
        <router-view v-slot="{ Component }">
          <Transition name="page-fade" mode="out-in">
            <component :is="Component" />
          </Transition>
        </router-view>
      </main>

      <!-- تذييل لوحة الإدارة -->
      <footer class="h-14 border-t border-saand-border dark:border-slate-800 px-6 flex items-center justify-between text-[11px] text-saand-gray dark:text-slate-400 bg-white/60 dark:bg-slate-900/60">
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
