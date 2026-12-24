<template>
  <div>
    <!-- خلفية تعتيم الشاشة للموبايل عند فتح القائمة -->
    <div
      v-if="isMobileOpen"
      @click="$emit('close-mobile')"
      class="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden transition-opacity"
    ></div>

    <!-- الشريط الجانبي: على الموبايل يكون دائماً عريضاً w-72 ويظهر الأسماء بوضوح -->
    <aside
      :class="[
        'fixed top-0 bottom-0 left-0 z-50 flex flex-col bg-saand-dark dark:bg-slate-900 border-r border-slate-700/60 dark:border-slate-800 transition-all duration-300 text-white shadow-2xl',
        // على الجوال دائماً بعرض كامل w-72 يظهر الأسماء، وعلى الكمبيوتر يتبع حالة الطي
        'w-72 sm:w-80 max-w-[85vw]',
        isCollapsed ? 'lg:w-20' : 'lg:w-72',
        // حركة الفتح والإغلاق للجوال
        isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      ]"
    >
      <!-- رأس القائمة: الشعار وزر الإغلاق المنفصل -->
      <div class="h-20 flex items-center justify-between px-5 border-b border-slate-700/60 dark:border-slate-800 flex-shrink-0">
        <router-link to="/admin" class="flex items-center gap-3 overflow-hidden">
          <div class="w-10 h-10 rounded-xl bg-saand-teal flex items-center justify-center text-white font-black text-xl flex-shrink-0 shadow-md">
            س
          </div>
          <div :class="['whitespace-nowrap transition-opacity duration-200', isCollapsed ? 'lg:hidden' : '']">
            <span class="text-lg font-black tracking-tight">سَنَد الإدارية</span>
            <span class="block text-[10px] text-saand-teal uppercase font-semibold">Security Control</span>
          </div>
        </router-link>

        <!-- زر طي القائمة للشاشات الكبيرة فقط -->
        <button
          @click="$emit('toggle-collapse')"
          class="hidden lg:flex p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800/80 transition"
          :title="isCollapsed ? 'توسيع القائمة' : 'طي القائمة'"
        >
          <svg class="w-5 h-5 transition-transform duration-200" :class="{ 'rotate-180': isCollapsed }" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
          </svg>
        </button>

        <!-- زر إغلاق صريح وواضح للجوال دون أي تداخل مع الشعار -->
        <button
          @click="$emit('close-mobile')"
          class="lg:hidden p-2 rounded-xl text-slate-300 hover:text-white bg-slate-800/80 transition text-sm font-bold flex items-center justify-center"
          title="إغلاق القائمة"
        >
          ✕
        </button>
      </div>

      <!-- قائمة الروابط القابلة للتمرير مع الأسماء الظاهرة دائماً على الجوال -->
      <div class="flex-1 overflow-y-auto px-3 py-5 space-y-6">
        <div v-for="(section, secIdx) in menuSections" :key="secIdx" class="space-y-1">
          <!-- عنوان المجموعة: ظاهر دائماً على الجوال ويختفي فقط عند طي الكمبيوتر -->
          <div
            :class="['px-3 text-[11px] font-bold text-slate-400 tracking-wider uppercase mb-2', isCollapsed ? 'lg:hidden' : '']"
          >
            {{ section.title }}
          </div>
          <div v-if="isCollapsed" class="hidden lg:block h-3"></div>

          <!-- روابط الأقسام: تظهر الاسم والأيقونة دائماً على الموبايل -->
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
          >
            <span class="text-xl flex-shrink-0">{{ item.icon }}</span>
            <!-- النص ظاهر دائماً على الجوال، ويختفي فقط إذا طوى المستخدم شاشة الكمبيوتر -->
            <span :class="['whitespace-nowrap flex-1', isCollapsed ? 'lg:hidden' : '']">
              {{ item.name }}
            </span>
            <span
              v-if="item.badge"
              :class="['px-2 py-0.5 rounded-full text-[10px] font-black bg-saand-primary text-white', isCollapsed ? 'lg:hidden' : '']"
            >
              {{ item.badge }}
            </span>
          </router-link>
        </div>
      </div>

      <!-- تذييل القائمة -->
      <div class="p-4 border-t border-slate-700/60 dark:border-slate-800 space-y-3 flex-shrink-0">
        <router-link
          to="/"
          class="flex items-center justify-center gap-2 w-full py-2.5 px-3 bg-slate-800/80 hover:bg-slate-700 rounded-xl text-xs font-bold text-slate-200 transition"
        >
          <span class="text-base">🌐</span>
          <span :class="[isCollapsed ? 'lg:hidden' : '']">معاينة الموقع العام ↗</span>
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
