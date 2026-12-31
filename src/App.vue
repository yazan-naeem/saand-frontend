<template>
  <div class="relative min-h-screen bg-saand-bg dark:bg-slate-950 text-saand-dark dark:text-slate-100 transition-colors duration-200">

    <!-- 1. واجهة الموقع العام -->
    <template v-if="!isAdminRoute">
      <!-- شريط مؤشر التقدم في القراءة العلوي -->
      <div class="fixed top-0 left-0 right-0 h-1 z-[100] bg-transparent pointer-events-none">
        <div
          class="h-full bg-gradient-to-r from-saand-teal to-saand-primary dark:from-emerald-400 dark:to-saand-teal transition-all duration-100 ease-out shadow-sm"
          :style="{ width: `${scrollProgress}%` }"
        ></div>
      </div>

      <!-- الرأس العام للموقع -->
      <HeaderNav />

      <!-- محتوى الصفحات العامة مع الانتقال الحركي السلس -->
      <main class="flex-grow pb-20 md:pb-0">
        <router-view v-slot="{ Component }">
          <Transition name="page-fade" mode="out-in">
            <component :is="Component" />
          </Transition>
        </router-view>
      </main>

      <!-- التذييل العام والشريط السفلي للهواتف -->
      <FooterNav />
      <BottomNav />

      <!-- زر العودة للأعلى -->
      <Transition
        enter-active-class="transition-all duration-300 ease-out"
        enter-from-class="opacity-0 translate-y-4 scale-75"
        enter-to-class="opacity-100 translate-y-0 scale-100"
        leave-active-class="transition-all duration-200 ease-in"
        leave-from-class="opacity-100 translate-y-0 scale-100"
        leave-to-class="opacity-0 translate-y-4 scale-75"
      >
        <button
          v-if="showBackToTop"
          @click="scrollToTop"
          :class="[
            'fixed bottom-20 md:bottom-6 z-40 p-3.5 rounded-2xl bg-saand-primary hover:bg-saand-dark dark:bg-saand-teal dark:hover:bg-[#12667d] text-white shadow-xl hover:shadow-2xl transition-all duration-200 flex items-center justify-center group focus:outline-none focus:ring-2 focus:ring-saand-teal',
            langStore.isRTL ? 'left-6' : 'right-6'
          ]"
          :title="langStore.t('common.backToTop')"
        >
          <svg class="w-5 h-5 transform group-hover:-translate-y-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
        </button>
      </Transition>

      <!-- المساعد الذكي التفاعلي لمنصة سند (Chatbot) -->
      <SanadChatbot />
    </template>

    <!-- 2. لوحة الإدارة المنفصلة (تستقل كلياً بغلافها الخاص) -->
    <template v-else>
      <router-view />
    </template>

  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { useRoute } from 'vue-router';
import HeaderNav from './components/layout/HeaderNav.vue';
import FooterNav from './components/layout/FooterNav.vue';
import BottomNav from './components/layout/BottomNav.vue';
import SanadChatbot from './components/common/SanadChatbot.vue';
import { useLangStore } from './stores/lang';

const route = useRoute();
const langStore = useLangStore();

const isAdminRoute = computed(() => route.path.startsWith('/admin'));

const scrollProgress = ref(0);
const showBackToTop = ref(false);

const handleScroll = () => {
  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;

  if (scrollHeight > 0) {
    scrollProgress.value = (scrollTop / scrollHeight) * 100;
  } else {
    scrollProgress.value = 0;
  }

  showBackToTop.value = scrollTop > 250;
};

const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
};

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true });
});

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
});
</script>
