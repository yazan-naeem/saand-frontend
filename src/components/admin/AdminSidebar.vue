<template>
  <div>
    <!-- خلفية تعتيم للموبايل -->
    <div
      v-if="isMobileOpen"
      @click="$emit('close-mobile')"
      class="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden transition-opacity"
    ></div>

    <!-- الشريط الجانبي: مثبت صراحة في أقصى اليسار (left-0) بحد فاصل أيمن (border-r) -->
    <aside
      :class="[
        'fixed top-0 bottom-0 left-0 z-50 flex flex-col bg-saand-dark dark:bg-slate-900 border-r border-slate-700/60 dark:border-slate-800 transition-all duration-300 text-white shadow-xl',
        isCollapsed ? 'w-20' : 'w-72',
        // التجاوب مع الهواتف: يخرج لليسار -translate-x-full ويدخل بسلاسة عند الفتح
        isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      ]"
    >
      <!-- الشعار وزر الطي -->
      <div class="h-20 flex items-center justify-between px-5 border-b border-slate-700/60 dark:border-slate-800">
        <router-link to="/admin" class="flex items-center gap-3 overflow-hidden">
          <div class="w-10 h-10 rounded-xl bg-saand-teal flex items-center justify-center text-white font-black text-xl flex-shrink-0 shadow-md">
            س
          </div>
          <div v-if="!isCollapsed" class="whitespace-nowrap transition-opacity duration-200">
            <span class="text-lg font-black tracking-tight">سَنَد الإدارية</span>
            <span class="block text-[10px] text-saand-teal uppercase font-semibold">Security Control</span>
          </div>
        </router-link>

        <!-- زر طي القائمة للشاشات الكبيرة -->
        <button
          @click="$emit('toggle-collapse')"
          class="hidden lg:flex p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800/80 transition"
          :title="isCollapsed ? 'توسيع القائمة' : 'طي القائمة'"
        >
          <svg class="w-5 h-5 transition-transform duration-200" :class="{ 'rotate-180': isCollapsed }" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
          </svg>
        </button>

        <!-- زر إغلاق للموبايل -->
        <button @click="$emit('close-mobile')" class="lg:hidden p-1.5 rounded-lg text-slate-300 hover:text-white">
          ✕
        </button>
      </div>

      <!-- قائمة الروابط القابلة للتمرير الداخلي -->
      <div class="flex-1 overflow-y-auto px-3 py-6 space-y-6">
        <div v-for="(section, secIdx) in menuSections" :key="secIdx" class="space-y-1">
          <div v-if="!isCollapsed" class="px-3 text-[11px] font-bold text-slate-400 tracking-wider uppercase mb-2">
            {{ section.title }}
          </div>
          <div v-else class="h-4"></div>

          <router-link
            v-for="item in section.items"
            :key="item.path"
            :to="item.path"
            @click="$emit('close-mobile')"
            :class="[
              'flex items-center gap-3.5 px-3.5 py-3 rounded-xl text-xs font-bold transition-all group relative',
              $route.path === item.path
                ? 'bg-saand-teal text-white shadow-md'
                : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
            ]"
            :title="isCollapsed ? item.name : ''"
          >
            <span class="text-lg flex-shrink-0">{{ item.icon }}</span>
            <span v-if="!isCollapsed" class="whitespace-nowrap flex-1">{{ item.name }}</span>
            <span v-if="!isCollapsed && item.badge" class="px-2 py-0.5 rounded-full text-[10px] font-black bg-saand-primary text-white">
              {{ item.badge }}
            </span>
          </router-link>
        </div>
      </div>

      <!-- تذييل القائمة -->
      <div class="p-4 border-t border-slate-700/60 dark:border-slate-800 space-y-3">
        <router-link
          to="/"
          class="flex items-center justify-center gap-2 w-full py-2.5 px-3 bg-slate-800/80 hover:bg-slate-700 rounded-xl text-xs font-bold text-slate-200 transition"
        >
          <span class="text-base">🌐</span>
          <span v-if="!isCollapsed">معاينة الموقع العام ↗</span>
        </router-link>
      </div>
    </aside>
  </div>
</template>

<script setup>
defineProps({
  isCollapsed: { type: Boolean, default: false },
  isMobileOpen: { type: Boolean, default: false }
});

defineEmits(['toggle-collapse', 'close-mobile']);

const menuSections = [
  {
    title: 'نظرة عامة',
    items: [
      { name: 'لوحة المعلومات', path: '/admin', icon: '📊' },
      { name: 'التحليلات والإحصائيات', path: '/admin/analytics', icon: '📈' }
    ]
  },
  {
    title: 'المحتوى والتعليم',
    items: [
      { name: 'إدارة المحتوى والمقالات', path: '/admin/content', icon: '📰' },
      { name: 'الاختبارات التفاعلية', path: '/admin/quizzes', icon: '🎯' },
      { name: 'إدارة البلاغات والروابط', path: '/admin/reports', icon: '⚠️', badge: 'جديد' }
    ]
  },
  {
    title: 'الأمان والمستخدمين',
    items: [
      { name: 'المستخدمين والصلاحيات', path: '/admin/users', icon: '👥' },
      { name: 'مركز الأمن والحماية', path: '/admin/security', icon: '🛡️' }
    ]
  },
  {
    title: 'المنظومة والنظام',
    items: [
      { name: 'إدارة الإشعارات', path: '/admin/notifications', icon: '🔔' },
      { name: 'إعدادات المنصة', path: '/admin/settings', icon: '⚙️' }
    ]
  }
];
</script>
