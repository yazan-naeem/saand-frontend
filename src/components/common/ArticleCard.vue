<template>
  <div class="bg-white dark:bg-slate-900 rounded-2xl border border-saand-border dark:border-slate-800 overflow-hidden hover:shadow-lg dark:hover:shadow-slate-800/40 transition-all duration-300 flex flex-col group">
    <div class="relative h-48 w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
      <img
        :src="article.image"
        :alt="article.title"
        class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        loading="lazy"
      />
      <span class="absolute top-3 right-3 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold text-saand-primary dark:text-saand-teal shadow-sm">
        {{ article.categoryName }}
      </span>
      <button
        v-if="showBookmark"
        @click.stop="toggleBookmark"
        class="absolute top-3 left-3 p-2 bg-white/90 dark:bg-slate-900/90 rounded-full text-saand-dark dark:text-slate-200 hover:text-saand-primary transition"
        title="حفظ في المفضلة"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" :class="{ 'fill-saand-primary text-saand-primary dark:fill-saand-teal dark:text-saand-teal': isSaved }" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
        </svg>
      </button>
    </div>

    <div class="p-5 flex-1 flex flex-col justify-between">
      <div>
        <div class="flex items-center gap-3 text-xs text-saand-gray dark:text-slate-400 mb-2">
          <span>{{ article.publishedAt }}</span>
          <span>•</span>
          <span>{{ article.readTime }}</span>
        </div>
        <h3 class="text-base font-bold text-saand-dark dark:text-white group-hover:text-saand-primary dark:group-hover:text-saand-teal transition-colors line-clamp-2 mb-2 leading-snug">
          {{ article.title }}
        </h3>
        <p class="text-xs text-saand-gray dark:text-slate-400 line-clamp-2 leading-relaxed">
          {{ article.description }}
        </p>
      </div>

      <div class="mt-4 pt-3 border-t border-saand-border dark:border-slate-800 flex items-center justify-between">
        <router-link
          :to="`/articles/${article.slug}`"
          class="text-xs font-bold text-saand-teal hover:text-saand-primary dark:hover:text-white inline-flex items-center gap-1 group-hover:underline"
        >
          قراءة المقال
          <span class="text-base">←</span>
        </router-link>
        <span class="text-[11px] text-slate-400 dark:text-slate-500 font-medium">{{ article.author }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useAuthStore } from '../../stores/auth';

const props = defineProps({
  article: { type: Object, required: true },
  showBookmark: { type: Boolean, default: true }
});

const authStore = useAuthStore();
const isSaved = computed(() => authStore.isBookmarked(props.article.id));

const toggleBookmark = () => {
  if (!authStore.isAuthenticated) {
    alert('يرجى تسجيل الدخول لحفظ المقالات في المفضلة.');
    return;
  }
  authStore.toggleBookmark(props.article.id);
};
</script>
