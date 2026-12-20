<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">

    <!-- رأس الصفحة -->
    <div class="text-start space-y-3">
      <h1 class="text-3xl sm:text-4xl font-black text-saand-dark dark:text-white">مكتبة المعرفة الرقمية</h1>
      <p class="text-sm text-saand-gray dark:text-slate-400 max-w-2xl">
        استكشف مقالاتنا المصنفة وتعرف على كيفية تأمين وجودك الرقمي ومواجهة التهديدات السيبرانية.
      </p>
    </div>

    <!-- شريط البحث والتصفية -->
    <div class="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-saand-border dark:border-slate-800 shadow-sm space-y-4 transition-colors">
      <div class="grid grid-cols-1 md:grid-cols-12 gap-4">

        <!-- حقل البحث النصي -->
        <div class="md:col-span-8 relative">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="ابحث بالعنوان أو الكلمات الدلالية (مثال: كلمات المرور، تصيد، احتيال)..."
            class="w-full ps-11 pe-12 py-3 bg-saand-bg dark:bg-slate-800 text-saand-dark dark:text-slate-100 rounded-xl border border-saand-border dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-saand-primary dark:focus:ring-saand-teal focus:border-transparent transition"
          />
          <span class="absolute start-4 top-3.5 text-saand-gray dark:text-slate-400">🔍</span>
          <button
            v-if="searchQuery"
            @click="searchQuery = ''"
            class="absolute end-4 top-3 text-xs text-saand-gray hover:text-saand-dark dark:hover:text-white"
          >
            مسح
          </button>
        </div>

        <!-- الترتيب -->
        <div class="md:col-span-4">
          <select
            v-model="sortBy"
            class="w-full py-3 px-4 bg-saand-bg dark:bg-slate-800 text-saand-dark dark:text-slate-100 rounded-xl border border-saand-border dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-saand-primary"
          >
            <option value="newest">الأحدث أولاً</option>
            <option value="oldest">الأقدم أولاً</option>
          </select>
        </div>
      </div>

      <!-- تصنيفات الفلترة السريعة -->
      <div class="flex items-center gap-2 overflow-x-auto pb-2 pt-1 text-xs">
        <button
          @click="selectedCategory = null"
          :class="[
            'px-4 py-2 rounded-xl font-bold whitespace-nowrap transition',
            selectedCategory === null
              ? 'bg-saand-primary text-white shadow-sm'
              : 'bg-saand-bg dark:bg-slate-800 text-saand-gray dark:text-slate-400 hover:text-saand-dark dark:hover:text-white border border-saand-border dark:border-slate-700'
          ]"
        >
          كافة التصنيفات ({{ contentStore.articles.length }})
        </button>

        <button
          v-for="cat in contentStore.categories"
          :key="cat.id"
          @click="selectedCategory = cat.id"
          :class="[
            'px-4 py-2 rounded-xl font-bold whitespace-nowrap transition',
            selectedCategory === cat.id
              ? 'bg-saand-primary text-white shadow-sm'
              : 'bg-saand-bg dark:bg-slate-800 text-saand-gray dark:text-slate-400 hover:text-saand-dark dark:hover:text-white border border-saand-border dark:border-slate-700'
          ]"
        >
          {{ cat.name }}
        </button>
      </div>
    </div>

    <!-- شبكة المقالات أو شاشة التحميل الهيكلي (Skeleton) -->
    <div>
      <div class="flex items-center justify-between mb-6 text-xs text-saand-gray dark:text-slate-400">
        <span v-if="!isLoading">عرض {{ filteredArticles.length }} مقال</span>
        <span v-else class="flex items-center gap-2 text-saand-teal font-bold">
          <span class="animate-spin text-sm">⏳</span> جارِ جلب المقالات من قاعدة البيانات...
        </span>

        <button
          v-if="(searchQuery || selectedCategory) && !isLoading"
          @click="resetFilters"
          class="text-saand-teal hover:underline font-bold"
        >
          إعادة ضبط التصفية
        </button>
      </div>

      <!-- 1. حالة الـ Skeleton Loading أثناء الاتصال بالسيرفر -->
      <div v-if="isLoading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <ArticleSkeleton v-for="n in 6" :key="n" />
      </div>

      <!-- 2. حالة عرض المقالات الحقيقية بعد جلبها -->
      <div v-else-if="filteredArticles.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <ArticleCard
          v-for="article in filteredArticles"
          :key="article.id"
          :article="article"
        />
      </div>

      <!-- 3. حالة عدم وجود نتائج مطابقة للبحث -->
      <div v-else class="bg-white dark:bg-slate-900 rounded-2xl border border-saand-border dark:border-slate-800 p-12 text-center space-y-4">
        <div class="text-4xl">🔎</div>
        <h3 class="text-lg font-bold text-saand-dark dark:text-white">لم نتمكن من العثور على مقالات مطابقة</h3>
        <p class="text-xs text-saand-gray dark:text-slate-400 max-w-md mx-auto">
          جرب البحث بكلمات أخرى أو اختر تصنيفاً مختلفاً لعرض المقالات المتاحة.
        </p>
        <button
          @click="resetFilters"
          class="px-5 py-2.5 bg-saand-primary text-white text-xs font-bold rounded-xl shadow hover:bg-saand-dark transition"
        >
          عرض جميع المقالات
        </button>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { useContentStore } from '../stores/content';
import ArticleCard from '../components/common/ArticleCard.vue';
import ArticleSkeleton from '../components/common/ArticleSkeleton.vue';

const route = useRoute();
const contentStore = useContentStore();

const searchQuery = ref('');
const selectedCategory = ref(null);
const sortBy = ref('newest');
const isLoading = ref(true);

onMounted(async () => {
  isLoading.value = true;

  if (route.query.category) {
    selectedCategory.value = Number(route.query.category);
  }

  // جلب المقالات والتصنيفات مباشرة من سيرفر Laravel الحقيقي
  try {
    await Promise.all([
      contentStore.fetchArticles(),
      contentStore.fetchCategories()
    ]);
  } catch (error) {
    console.error('تعذر جلب البيانات:', error);
  } finally {
    isLoading.value = false;
  }
});

const resetFilters = () => {
  searchQuery.value = '';
  selectedCategory.value = null;
};

// تصفية المقالات القادمة من الـ API
const filteredArticles = computed(() => {
  return (contentStore.articles || [])
    .filter(article => {
      const title = article.title || '';
      const desc = article.description || '';
      const matchesSearch =
        title.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
        desc.toLowerCase().includes(searchQuery.value.toLowerCase());

      const matchesCat =
        selectedCategory.value === null || article.categoryId === selectedCategory.value;

      return matchesSearch && matchesCat;
    })
    .sort((a, b) => {
      if (sortBy.value === 'newest') {
        return new Date(b.publishedAt) - new Date(a.publishedAt);
      } else {
        return new Date(a.publishedAt) - new Date(b.publishedAt);
      }
    });
});
</script>
