<template>
  <div class="space-y-6">
    <!-- رأس الصفحة مع أزرار الإجراءات السريعة -->
    <div
      class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-saand-border dark:border-slate-800"
    >
      <div>
        <h1 class="text-2xl font-black text-saand-dark dark:text-white">
          إدارة المحتوى ومكتبة التوعية
        </h1>
        <p class="text-xs text-saand-gray dark:text-slate-400 mt-1">
          نشر وتعديل المقالات التخصصية، إدارة التصنيفات والوسوم الأمنية.
        </p>
      </div>

      <div class="flex items-center gap-3">
        <button
          @click="openCategoryModal = true"
          class="px-4 py-2.5 rounded-xl border border-saand-border dark:border-slate-700 bg-white dark:bg-slate-800 text-saand-dark dark:text-slate-200 text-xs font-bold hover:bg-slate-50 transition"
        >
          🏷️ إدارة التصنيفات ({{ contentStore.categories.length }})
        </button>

        <button
          @click="openCreateArticleModal"
          class="px-5 py-2.5 rounded-xl bg-saand-teal hover:bg-[#12667d] text-white text-xs font-bold shadow-md transition flex items-center gap-1.5"
        >
          <span>➕</span>
          <span>إضافة مقال جديد</span>
        </button>
      </div>
    </div>

    <!-- شريط البحث والتصفية المتقدم -->
    <div
      class="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-saand-border dark:border-slate-800 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4"
    >
      <div class="relative w-full sm:w-80">
        <input
          v-model="searchQuery"
          type="text"
          placeholder="ابحث بالعنوان أو محتوى المقال..."
          class="w-full ps-10 pe-4 py-2.5 bg-saand-bg dark:bg-slate-800 text-saand-dark dark:text-white rounded-xl border border-saand-border dark:border-slate-700 text-xs focus:ring-2 focus:ring-saand-teal focus:outline-none"
        />
        <span class="absolute start-3 top-2.5 text-saand-gray">🔍</span>
      </div>

      <div class="flex items-center gap-3 w-full sm:w-auto overflow-x-auto">
        <!-- تصفية حسب التصنيف -->
        <select
          v-model="selectedCategory"
          class="py-2.5 px-3 bg-saand-bg dark:bg-slate-800 text-saand-dark dark:text-white rounded-xl border border-saand-border dark:border-slate-700 text-xs focus:outline-none"
        >
          <option :value="null">كافة التصنيفات</option>
          <option v-for="cat in contentStore.categories" :key="cat.id" :value="cat.id">
            {{ cat.name }}
          </option>
        </select>

        <!-- تصفية حسب الحالة -->
        <select
          v-model="selectedStatus"
          class="py-2.5 px-3 bg-saand-bg dark:bg-slate-800 text-saand-dark dark:text-white rounded-xl border border-saand-border dark:border-slate-700 text-xs focus:outline-none"
        >
          <option value="all">كافة الحالات</option>
          <option value="published">منشور</option>
          <option value="draft">مسودة</option>
        </select>

        <span class="text-xs text-saand-gray dark:text-slate-400 font-bold whitespace-nowrap">
          عرض {{ filteredArticles.length }} مقال
        </span>
      </div>
    </div>

    <!-- جدول إدارة المقالات التفاعلي -->
    <div
      class="bg-white dark:bg-slate-900 rounded-2xl border border-saand-border dark:border-slate-800 overflow-hidden shadow-sm"
    >
      <div class="overflow-x-auto">
        <table class="w-full text-start text-xs">
          <thead
            class="bg-saand-bg dark:bg-slate-800 text-saand-gray dark:text-slate-300 font-bold border-b border-saand-border dark:border-slate-700"
          >
            <tr>
              <th class="p-4">المقال والصورة</th>
              <th class="p-4">التصنيف</th>
              <th class="p-4">الكاتب</th>
              <th class="p-4">وقت القراءة</th>
              <th class="p-4">الحالة</th>
              <th class="p-4 text-center">الإجراءات</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-saand-border dark:divide-slate-800">
            <tr
              v-for="article in filteredArticles"
              :key="article.id"
              class="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition"
            >
              <!-- صورة وعنوان المقال -->
              <td class="p-4">
                <div class="flex items-center gap-3">
                  <div
                    class="w-12 h-12 rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 flex-shrink-0 border border-slate-200 dark:border-slate-700"
                  >
                    <img
                      :src="article.image"
                      :alt="article.title"
                      class="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <div
                      class="font-bold text-saand-dark dark:text-white max-w-xs sm:max-w-md truncate"
                    >
                      {{ article.title }}
                    </div>
                    <div class="text-[11px] text-saand-gray dark:text-slate-400 font-mono mt-0.5">
                      /{{ article.slug }}
                    </div>
                  </div>
                </div>
              </td>

              <!-- التصنيف -->
              <td class="p-4">
                <span
                  class="px-2.5 py-1 rounded-lg bg-sky-50 dark:bg-slate-800 text-saand-primary dark:text-sky-300 font-bold text-[11px]"
                >
                  {{ article.categoryName }}
                </span>
              </td>

              <!-- الكاتب -->
              <td class="p-4 text-saand-gray dark:text-slate-300">{{ article.author }}</td>

              <!-- وقت القراءة -->
              <td class="p-4 text-saand-gray dark:text-slate-400 font-mono">
                ⏱️ {{ article.readTime }}
              </td>

              <!-- الحالة (منشور / مسودة) مع إمكانية التبديل بنقرة -->
              <td class="p-4">
                <span
                  :class="[
                    'px-2.5 py-1 rounded-full text-[10px] font-bold border inline-flex items-center gap-1.5',
                    article.status === 'published'
                      ? 'bg-emerald-50 dark:bg-emerald-950/40 text-saand-green border-emerald-200 dark:border-emerald-800'
                      : 'bg-amber-50 dark:bg-amber-950/40 text-saand-orange border-amber-200 dark:border-amber-800',
                  ]"
                >
                  <span
                    class="w-1.5 h-1.5 rounded-full"
                    :class="article.status === 'published' ? 'bg-saand-green' : 'bg-saand-orange'"
                  ></span>
                  <span>{{ article.status === 'published' ? 'منشور' : 'مسودة' }}</span>
                </span>
              </td>

              <!-- إجراءات التحكم -->
              <td class="p-4 text-center">
                <div class="flex items-center justify-center gap-2">
                  <router-link
                    :to="`/articles/${article.slug}`"
                    target="_blank"
                    class="p-1.5 rounded-lg text-saand-teal hover:bg-sky-50 dark:hover:bg-slate-800"
                    title="معاينة المقال بالموقع"
                  >
                    👁️
                  </router-link>
                  <button
                    @click="openEditModal(article)"
                    class="p-1.5 rounded-lg text-saand-primary dark:text-sky-400 hover:bg-sky-50 dark:hover:bg-slate-800"
                    title="تعديل المقال"
                  >
                    ✏️
                  </button>
                  <button
                    @click="handleDeleteArticle(article)"
                    class="p-1.5 rounded-lg text-saand-red hover:bg-red-50 dark:hover:bg-red-950/40"
                    title="حذف المقال"
                  >
                    🗑️
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div
        v-if="filteredArticles.length === 0"
        class="p-12 text-center text-xs text-saand-gray dark:text-slate-400"
      >
        لم يتم العثور على أي مقالات تطابق شروط التصفية والبحث.
      </div>
    </div>

    <!-- نافذة إضافة / تعديل مقال (Modal) -->
    <div
      v-if="showArticleModal"
      class="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div
        class="bg-white dark:bg-slate-900 rounded-3xl max-w-3xl w-full p-6 sm:p-8 space-y-4 max-h-[90vh] overflow-y-auto border border-saand-border dark:border-slate-800 shadow-2xl"
      >
        <div
          class="flex items-center justify-between border-b border-saand-border dark:border-slate-800 pb-3"
        >
          <h3 class="text-base font-bold text-saand-dark dark:text-white">
            {{ isEditing ? 'تعديل بيانات المقال التوعوي' : 'إضافة ونشر مقال توعوي جديد' }}
          </h3>
          <button
            @click="showArticleModal = false"
            class="text-saand-gray hover:text-saand-dark dark:hover:text-white text-lg font-bold"
          >
            ✕
          </button>
        </div>

        <form @submit.prevent="saveArticle" class="space-y-4 text-xs">
          <div>
            <label class="block font-bold text-saand-dark dark:text-slate-300 mb-1"
              >عنوان المقال:</label
            >
            <input
              v-model="form.title"
              required
              type="text"
              placeholder="مثال: دليلك لكشف رسائل الاحتيال عبر واتساب"
              class="w-full px-3.5 py-2.5 rounded-xl border border-saand-border dark:border-slate-700 bg-saand-bg dark:bg-slate-800 text-saand-dark dark:text-white focus:ring-2 focus:ring-saand-teal focus:outline-none"
            />
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label class="block font-bold text-saand-dark dark:text-slate-300 mb-1"
                >التصنيف:</label
              >
              <select
                v-model="form.categoryId"
                required
                class="w-full px-3 py-2.5 rounded-xl border border-saand-border dark:border-slate-700 bg-saand-bg dark:bg-slate-800 text-saand-dark dark:text-white focus:outline-none"
              >
                <option v-for="c in contentStore.categories" :key="c.id" :value="c.id">
                  {{ c.name }}
                </option>
              </select>
            </div>

            <div>
              <label class="block font-bold text-saand-dark dark:text-slate-300 mb-1"
                >وقت القراءة المقدر:</label
              >
              <input
                v-model="form.readTime"
                placeholder="مثال: 4 دقائق"
                required
                type="text"
                class="w-full px-3 py-2.5 rounded-xl border border-saand-border dark:border-slate-700 bg-saand-bg dark:bg-slate-800 text-saand-dark dark:text-white focus:outline-none"
              />
            </div>

            <div>
              <label class="block font-bold text-saand-dark dark:text-slate-300 mb-1"
                >حالة المقال:</label
              >
              <select
                v-model="form.status"
                class="w-full px-3 py-2.5 rounded-xl border border-saand-border dark:border-slate-700 bg-saand-bg dark:bg-slate-800 text-saand-dark dark:text-white focus:outline-none"
              >
                <option value="published">منشور فوراً</option>
                <option value="draft">حفظ كمسودة</option>
              </select>
            </div>
          </div>

          <div>
            <label class="block font-bold text-saand-dark dark:text-slate-300 mb-1"
              >رابط الصورة البارزة (URL):</label
            >
            <input
              v-model="form.image"
              type="url"
              placeholder="https://images.unsplash.com/..."
              class="w-full px-3 py-2.5 rounded-xl border border-saand-border dark:border-slate-700 bg-saand-bg dark:bg-slate-800 text-saand-dark dark:text-white focus:outline-none font-mono"
            />
          </div>

          <div>
            <label class="block font-bold text-saand-dark dark:text-slate-300 mb-1"
              >وصف موجز للمقال:</label
            >
            <textarea
              v-model="form.description"
              rows="2"
              required
              placeholder="نبذة توضيحية مختصرة تظهر في بطاقة المقال..."
              class="w-full px-3 py-2 rounded-xl border border-saand-border dark:border-slate-700 bg-saand-bg dark:bg-slate-800 text-saand-dark dark:text-white focus:outline-none"
            ></textarea>
          </div>

          <div>
            <label class="block font-bold text-saand-dark dark:text-slate-300 mb-1"
              >المحتوى الكامل للمقال (يدعم التنسيقات والفقرات):</label
            >
            <textarea
              v-model="form.content"
              rows="7"
              required
              placeholder="اكتب المقال التوعوي كاملاً هنا..."
              class="w-full px-3 py-2 rounded-xl border border-saand-border dark:border-slate-700 bg-saand-bg dark:bg-slate-800 text-saand-dark dark:text-white focus:outline-none leading-relaxed"
            ></textarea>
          </div>

          <div
            class="flex items-center justify-end gap-3 pt-4 border-t border-saand-border dark:border-slate-800"
          >
            <button
              type="button"
              @click="showArticleModal = false"
              class="px-4 py-2.5 rounded-xl border border-saand-border dark:border-slate-700 text-saand-gray font-bold"
            >
              إلغاء
            </button>
            <button
              type="submit"
              class="px-6 py-2.5 rounded-xl bg-saand-teal hover:bg-[#12667d] text-white font-bold transition shadow-md"
            >
              {{ isEditing ? 'تحديث المقال' : 'نشر المقال الآن' }}
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- نافذة إدارة التصنيفات (Modal) -->
    <div
      v-if="openCategoryModal"
      class="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div
        class="bg-white dark:bg-slate-900 rounded-3xl max-w-md w-full p-6 space-y-4 border border-saand-border dark:border-slate-800 shadow-2xl"
      >
        <div
          class="flex items-center justify-between border-b border-saand-border dark:border-slate-800 pb-3"
        >
          <h3 class="text-sm font-bold text-saand-dark dark:text-white">
            التصنيفات الأمنية المعتمدة
          </h3>
          <button
            @click="openCategoryModal = false"
            class="text-saand-gray hover:text-saand-dark text-base font-bold"
          >
            ✕
          </button>
        </div>

        <div class="space-y-2 max-h-64 overflow-y-auto">
          <div
            v-for="cat in contentStore.categories"
            :key="cat.id"
            class="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl flex items-center justify-between text-xs"
          >
            <div>
              <div class="font-bold text-saand-dark dark:text-white">{{ cat.name }}</div>
              <div class="text-[10px] text-saand-gray dark:text-slate-400 font-mono">
                /{{ cat.slug }}
              </div>
            </div>
            <span
              class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-sky-50 dark:bg-slate-700 text-saand-teal"
            >
              {{ cat.articlesCount || 0 }} مقالات
            </span>
          </div>
        </div>

        <div class="pt-2">
          <button
            @click="openCategoryModal = false"
            class="w-full py-2.5 bg-slate-100 dark:bg-slate-800 rounded-xl text-xs font-bold text-saand-dark dark:text-slate-200"
          >
            إغلاق
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { useContentStore } from '../../stores/content'

const contentStore = useContentStore()

const searchQuery = ref('')
const selectedCategory = ref(null)
const selectedStatus = ref('all')

const showArticleModal = ref(false)
const openCategoryModal = ref(false)
const isEditing = ref(false)
const currentEditingId = ref(null)

const form = reactive({
  title: '',
  categoryId: 1,
  readTime: '4 دقائق',
  description: '',
  content: '',
  image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&auto=format&fit=crop',
  status: 'published',
})

onMounted(async () => {
  if (contentStore.articles.length === 0) {
    await contentStore.fetchArticles()
  }
  if (contentStore.categories.length === 0) {
    await contentStore.fetchCategories()
  }
})

const filteredArticles = computed(() => {
  return contentStore.articles.filter((article) => {
    const title = (article.title || '').toLowerCase()
    const desc = (article.description || '').toLowerCase()
    const search = searchQuery.value.toLowerCase()

    const matchesSearch = title.includes(search) || desc.includes(search)
    const matchesCategory =
      selectedCategory.value === null || article.categoryId === selectedCategory.value
    const matchesStatus = selectedStatus.value === 'all' || article.status === selectedStatus.value

    return matchesSearch && matchesCategory && matchesStatus
  })
})

const openCreateArticleModal = () => {
  isEditing.value = false
  currentEditingId.value = null
  form.title = ''
  form.description = ''
  form.content = ''
  form.categoryId = contentStore.categories[0]?.id || 1
  form.status = 'published'
  showArticleModal.value = true
}

const openEditModal = (article) => {
  isEditing.value = true
  currentEditingId.value = article.id
  form.title = article.title
  form.categoryId = article.categoryId
  form.readTime = article.readTime || '4 دقائق'
  form.description = article.description
  form.content = article.content || article.description
  form.image = article.image
  form.status = article.status || 'published'
  showArticleModal.value = true
}

const saveArticle = async () => {
  try {
    await contentStore.addArticle({
      title: form.title,
      categoryId: form.categoryId,
      description: form.description,
      content: form.content,
      readTime: form.readTime,
      image: form.image,
      status: form.status,
    })
    showArticleModal.value = false
    alert('تم حفظ ونشر المقال بنجاح داخل قاعدة البيانات!')
  } catch (err) {
    alert(err.message || 'حدث خطأ أثناء حفظ المقال.')
  }
}
const handleDeleteArticle = async (article) => {
  if (confirm(`هل أنت متأكد من حذف مقال "${article.title}" نهائياً من قاعدة البيانات؟`)) {
    await contentStore.deleteArticle(article.id)
  }
}
</script>
