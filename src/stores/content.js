import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import api from '../services/api';

export const useContentStore = defineStore('content', () => {
  const articles = ref([]);
  const categories = ref([]);
  const activeTip = ref(null);
  const sources = ref([]);
  const isLoading = ref(false);

  // 1. جلب المقالات من الـ API
  const fetchArticles = async (params = {}) => {
    isLoading.value = true;
    try {
      const response = await api.get('/articles', { params });
      articles.value = response.data.data || [];
    } catch (err) {
      console.error('خطأ في جلب المقالات من السيرفر:', err);
    } finally {
      isLoading.value = false;
    }
  };

  // 2. جلب مقال محدد بالـ slug
  const getArticleBySlug = (slug) => {
    return articles.value.find(a => a.slug === slug);
  };

  // 3. جلب التصنيفات
  const fetchCategories = async () => {
    try {
      const response = await api.get('/categories');
      categories.value = response.data.data || [];
    } catch (err) {
      console.error('خطأ في جلب التصنيفات');
    }
  };

  // 4. جلب النصيحة اليومية
  const fetchActiveTip = async () => {
    try {
      const response = await api.get('/tips/active');
      activeTip.value = response.data.data;
    } catch (err) {
      console.error('خطأ في جلب النصيحة');
    }
  };

  // 5. جلب المصادر الموثوقة
  const fetchSources = async () => {
    try {
      const response = await api.get('/sources');
      sources.value = response.data.data || [];
    } catch (err) {
      console.error('خطأ في جلب المصادر');
    }
  };

  // 6. إضافة مقال جديد (للإدارة)
  const addArticle = async (articleData) => {
    try {
      const response = await api.post('/admin/articles', articleData);
      await fetchArticles();
      return response.data.data;
    } catch (error) {
      const message = error.response?.data?.message || 'فشل نشر المقال';
      throw new Error(message);
    }
  };

  // 7. حذف مقال
  const deleteArticle = async (id) => {
    try {
      await api.delete(`/admin/articles/${id}`);
      articles.value = articles.value.filter(a => a.id !== id);
    } catch (err) {
      alert('فشل حذف المقال من السيرفر');
    }
  };

  // استدعاء البيانات التأسيسية تلقائياً
  const initContent = async () => {
    await Promise.all([
      fetchCategories(),
      fetchArticles(),
      fetchActiveTip(),
      fetchSources()
    ]);
  };

  return {
    articles,
    categories,
    activeTip,
    sources,
    isLoading,
    fetchArticles,
    getArticleBySlug,
    fetchCategories,
    fetchActiveTip,
    fetchSources,
    addArticle,
    deleteArticle,
    initContent
  };
});
