<template>
  <!-- 1. شاشة الهيكل العظمي (Skeleton Loading) أثناء جلب المقال من السيرفر -->
  <div v-if="isLoading" class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-pulse">
    <div class="flex items-center justify-between">
      <div class="h-4 w-36 bg-slate-200 dark:bg-slate-800 rounded-lg"></div>
      <div class="h-6 w-24 bg-slate-200 dark:bg-slate-800 rounded-full"></div>
    </div>
    <div class="space-y-4">
      <div class="h-8 w-4/5 bg-slate-300 dark:bg-slate-700 rounded-xl"></div>
      <div class="h-8 w-2/3 bg-slate-300 dark:bg-slate-700 rounded-xl"></div>
    </div>
    <div class="h-80 w-full bg-slate-200 dark:bg-slate-800 rounded-3xl"></div>
    <div class="h-16 w-full bg-slate-200 dark:bg-slate-800 rounded-2xl"></div>
    <div class="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-saand-border dark:border-slate-800 space-y-4">
      <div class="h-4 w-full bg-slate-200 dark:bg-slate-800 rounded"></div>
      <div class="h-4 w-11/12 bg-slate-200 dark:bg-slate-800 rounded"></div>
      <div class="h-4 w-3/4 bg-slate-200 dark:bg-slate-800 rounded"></div>
    </div>
  </div>

  <!-- 2. عرض محتوى المقال الفعلي المحمل من قاعدة البيانات -->
  <div v-else-if="article" class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">

    <!-- زر الرجوع ومسار التصفح -->
    <div class="flex items-center justify-between">
      <router-link
        to="/articles"
        class="inline-flex items-center gap-2 text-xs font-bold text-saand-teal hover:text-saand-primary transition"
      >
        <span>→</span>
        <span>العودة إلى مكتبة المقالات</span>
      </router-link>

      <span class="px-3 py-1 bg-white dark:bg-slate-800 border border-saand-border dark:border-slate-700 text-saand-primary dark:text-saand-teal text-xs font-bold rounded-full">
        {{ article.categoryName }}
      </span>
    </div>

    <!-- رأس المقال -->
    <div class="space-y-4 text-start">
      <h1 class="text-3xl sm:text-4xl font-black text-saand-dark dark:text-white leading-tight">
        {{ article.title }}
      </h1>

      <div class="flex flex-wrap items-center gap-4 text-xs text-saand-gray dark:text-slate-400 pt-2 border-b border-saand-border dark:border-slate-800 pb-4">
        <span>✍️ كُتب بواسطة: <strong class="text-saand-dark dark:text-slate-200">{{ article.author }}</strong></span>
        <span>•</span>
        <span>📅 نُشر في: {{ article.publishedAt }}</span>
        <span>•</span>
        <span>⏱️ وقت القراءة: {{ article.readTime }}</span>
      </div>
    </div>

    <!-- الصورة البارزة للمقال -->
    <div class="rounded-3xl overflow-hidden border border-saand-border dark:border-slate-800 shadow-sm max-h-96 w-full">
      <img :src="article.image" :alt="article.title" class="w-full h-full object-cover" />
    </div>

    <!-- صندوق إجراءات التفاعل: الحفظ والمشاركة المباشرة -->
    <div class="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-saand-border dark:border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
      <span class="text-xs text-saand-gray dark:text-slate-400">هل وجدت هذا الدليل مفيداً؟ احفظه أو شاركه مع من يهمك أمره:</span>

      <div class="flex items-center gap-3">
        <ShareButton
          :title="article.title"
          :text="article.description"
        />

        <button
          @click="handleBookmark"
          :class="[
            'px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-2 transition',
            isSaved
              ? 'bg-emerald-50 dark:bg-emerald-950/40 text-saand-green border border-saand-green'
              : 'bg-saand-bg dark:bg-slate-800 text-saand-dark dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 border border-saand-border dark:border-slate-700'
          ]"
        >
          <span>{{ isSaved ? 'محفوظ في مفضلتك' : 'حفظ المقال' }}</span>
          <span>{{ isSaved ? '✓' : '🔖' }}</span>
        </button>
      </div>
    </div>

    <!-- شريط أدوات القراءة الميسرة والنطق الصوتي لذوي الاحتياج -->
    <div class="bg-white dark:bg-slate-900 p-4 sm:p-5 rounded-2xl border border-saand-border dark:border-slate-800 shadow-sm flex flex-wrap items-center justify-between gap-4">

      <!-- ميزة النطق الصوتي العربي الجديد -->
      <div class="flex items-center gap-2">
        <AudioReader :text="article.title + '. ' + article.content" />
      </div>

      <!-- أدوات حجم الخط -->
      <div class="flex items-center gap-2">
        <span class="text-xs font-bold text-saand-dark dark:text-slate-300 flex items-center gap-1.5 ml-2">
          <span>👓</span>
          <span>حجم الخط:</span>
        </span>

        <button
          @click="decreaseFontSize"
          :disabled="fontSizeLevel === 0"
          class="w-8 h-8 rounded-xl bg-saand-bg dark:bg-slate-800 border border-saand-border dark:border-slate-700 text-saand-dark dark:text-slate-200 font-bold text-sm hover:bg-slate-200 dark:hover:bg-slate-700 transition disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center shadow-sm"
          title="تصغير حجم الخط"
        >
          A-
        </button>

        <button
          @click="resetFontSize"
          class="px-2.5 h-8 rounded-xl bg-saand-bg dark:bg-slate-800 border border-saand-border dark:border-slate-700 text-saand-teal font-bold text-xs hover:bg-slate-200 dark:hover:bg-slate-700 transition flex items-center justify-center shadow-sm"
        >
          100%
        </button>

        <button
          @click="increaseFontSize"
          :disabled="fontSizeLevel === fontSizes.length - 1"
          class="w-8 h-8 rounded-xl bg-saand-bg dark:bg-slate-800 border border-saand-border dark:border-slate-700 text-saand-dark dark:text-slate-200 font-bold text-base hover:bg-slate-200 dark:hover:bg-slate-700 transition disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center shadow-sm"
          title="تكبير حجم الخط"
        >
          A+
        </button>
      </div>

      <!-- خيارات التباين والراحة -->
      <div class="flex items-center gap-1.5">
        <span class="text-xs font-bold text-saand-dark dark:text-slate-300 ml-2">التباين:</span>

        <button
          @click="readingMode = 'default'"
          :class="[
            'px-3 py-1.5 rounded-xl text-xs font-bold transition border',
            readingMode === 'default'
              ? 'bg-saand-primary text-white border-saand-primary shadow-sm'
              : 'bg-saand-bg dark:bg-slate-800 text-saand-gray dark:text-slate-400 border-saand-border dark:border-slate-700 hover:text-saand-dark'
          ]"
        >
          افتراضي
        </button>

        <button
          @click="readingMode = 'sepia'"
          :class="[
            'px-3 py-1.5 rounded-xl text-xs font-bold transition border flex items-center gap-1',
            readingMode === 'sepia'
              ? 'bg-[#e8d5b5] text-[#3d2e1e] border-[#bda682] shadow-sm ring-2 ring-[#e8d5b5]'
              : 'bg-[#fcf5e5] text-[#5c462e] border-[#e6d7bc] hover:bg-[#f3ebd3]'
          ]"
          title="نمط الورق الدافئ لتقليل إجهاد العين"
        >
          <span>📜</span>
          <span>ورقي</span>
        </button>

        <button
          @click="readingMode = 'high-contrast'"
          :class="[
            'px-3 py-1.5 rounded-xl text-xs font-black transition border flex items-center gap-1',
            readingMode === 'high-contrast'
              ? 'bg-black text-yellow-300 border-yellow-400 shadow-md ring-2 ring-yellow-400'
              : 'bg-slate-900 text-yellow-400 border-slate-700 hover:bg-black'
          ]"
          title="تباين أقصى فائق مخصص لضعاف البصر وكبار السن"
        >
          <span>👁️</span>
          <span>تباين عالٍ</span>
        </button>
      </div>
    </div>

    <!-- نص المقال الرئيسي المحمل بالكامل من السيرفر -->
    <article
      :class="[
        'p-8 sm:p-12 rounded-3xl border transition-all duration-300 leading-loose whitespace-pre-line',
        currentFontSizeClass,
        articleContrastClasses
      ]"
    >
      {{ article.content }}
    </article>

    <!-- صندوق نصائح سند الإضافية -->
    <div class="bg-sky-50 dark:bg-slate-900 border border-saand-teal/30 dark:border-slate-800 p-6 rounded-2xl space-y-3">
      <div class="flex items-center gap-2 text-saand-teal font-bold text-sm">
        <span>💡</span>
        <span>إرشادات أمان إضافية من فريق سند</span>
      </div>
      <ul class="text-xs text-saand-dark dark:text-slate-300 space-y-2 list-disc list-inside leading-relaxed">
        <li>قم بتطبيق التوصيات الواردة في هذا المقال فوراً على أهم حساباتك.</li>
        <li>شارك هذه المعلومة مع أفراد عائلتك لحمايتهم من الوقوع في فخ الاحتيال.</li>
        <li>في حال الشك بتعرضك لاختراق، غير كلمات المرور فوراً من جهاز نظيف.</li>
      </ul>
    </div>

    <!-- مقالات ذات صلة -->
    <div v-if="relatedArticles.length > 0" class="pt-8 space-y-6">
      <h3 class="text-xl font-bold text-saand-dark dark:text-white">مقالات ذات صلة قد تهمك</h3>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ArticleCard
          v-for="rel in relatedArticles"
          :key="rel.id"
          :article="rel"
        />
      </div>
    </div>

  </div>

  <!-- حالة المقال غير موجود -->
  <div v-else class="max-w-md mx-auto py-20 text-center space-y-4">
    <div class="text-4xl">⚠️</div>
    <h2 class="text-xl font-bold text-saand-dark dark:text-white">المقال المطلوب غير موجود</h2>
    <p class="text-xs text-saand-gray dark:text-slate-400">ربما تم نقله أو حذفه من المنصة.</p>
    <router-link to="/articles" class="inline-block px-5 py-2.5 bg-saand-primary text-white text-xs font-bold rounded-xl">
      العودة للمكتبة
    </router-link>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue';
import { useRoute } from 'vue-router';
import { useAuthStore } from '../stores/auth';
import api from '../services/api';
import ArticleCard from '../components/common/ArticleCard.vue';
import ShareButton from '../components/common/ShareButton.vue';
import AudioReader from '../components/common/AudioReader.vue';

const route = useRoute();
const authStore = useAuthStore();

const article = ref(null);
const isLoading = ref(true);

const fetchArticleDetails = async () => {
  isLoading.value = true;
  try {
    const response = await api.get(`/articles/${route.params.slug}`);
    article.value = response.data.data;
  } catch (error) {
    console.error('تعذر جلب تفاصيل المقال من السيرفر:', error);
    article.value = null;
  } finally {
    isLoading.value = false;
  }
};

onMounted(() => {
  fetchArticleDetails();
});

watch(() => route.params.slug, () => {
  fetchArticleDetails();
});

// أدوات القراءة الميسرة
const fontSizes = ['text-sm', 'text-base', 'text-lg', 'text-xl', 'text-2xl'];
const fontSizeLevel = ref(1);
const readingMode = ref('default');

const currentFontSizeClass = computed(() => fontSizes[fontSizeLevel.value]);

const increaseFontSize = () => {
  if (fontSizeLevel.value < fontSizes.length - 1) fontSizeLevel.value++;
};

const decreaseFontSize = () => {
  if (fontSizeLevel.value > 0) fontSizeLevel.value--;
};

const resetFontSize = () => {
  fontSizeLevel.value = 1;
};

const articleContrastClasses = computed(() => {
  switch (readingMode.value) {
    case 'sepia':
      return 'bg-[#fcf5e5] text-[#3b2d1d] border-[#e2d0b0] shadow-md';
    case 'high-contrast':
      return 'bg-black text-yellow-300 border-4 border-yellow-400 shadow-2xl font-bold tracking-wide';
    default:
      return 'bg-white dark:bg-slate-900 text-saand-dark dark:text-slate-200 border-saand-border dark:border-slate-800 shadow-sm';
  }
});

const isSaved = computed(() => {
  return article.value ? authStore.isBookmarked(article.value.id) : false;
});

const handleBookmark = () => {
  if (!authStore.isAuthenticated) {
    alert('يرجى تسجيل الدخول أولاً لتتمكن من إضافة المقالات لمفضلتك.');
    return;
  }
  authStore.toggleBookmark(article.value.id);
};

const relatedArticles = computed(() => {
  return article.value?.relatedArticles || [];
});
</script>
