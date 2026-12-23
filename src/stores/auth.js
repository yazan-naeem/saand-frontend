import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import api from '../services/api';

export const useAuthStore = defineStore('auth', () => {
  const user = ref(JSON.parse(localStorage.getItem('saand_currentUser')) || null);
  const token = ref(localStorage.getItem('saand_token') || null);
  const users = ref([]);
  const bookmarks = ref(JSON.parse(localStorage.getItem('saand_bookmarks')) || []);
  const completedQuizzes = ref(JSON.parse(localStorage.getItem('saand_completed_quizzes')) || []);

  const isAuthenticated = computed(() => !!user.value && !!token.value);
  const userRole = computed(() => user.value?.role || 'guest');
  const isAdmin = computed(() => ['admin', 'super_admin'].includes(user.value?.role));
  const isModerator = computed(() => ['moderator', 'editor', 'admin', 'super_admin'].includes(user.value?.role));

  const login = async (credentials) => {
    try {
      const response = await api.post('/login', credentials);
      const data = response.data;

      // إذا أعاد السيرفر خطأ صريحاً
      if (data.status === 'error') {
        throw new Error(data.message);
      }

      user.value = data.user;
      token.value = data.token;

      localStorage.setItem('saand_currentUser', JSON.stringify(data.user));
      localStorage.setItem('saand_token', data.token);

      await fetchUserData();
      return data.user;
    } catch (error) {
      console.error('تفاصيل خطأ تسجيل الدخول:', error);
      const message = error.response?.data?.message || error.message || 'فشل تسجيل الدخول';
      throw new Error(message);
    }
  };

  const register = async (userData) => {
    try {
      const response = await api.post('/register', userData);
      const data = response.data;

      if (data.status === 'error') {
        throw new Error(data.message);
      }

      user.value = data.user;
      token.value = data.token;

      localStorage.setItem('saand_currentUser', JSON.stringify(data.user));
      localStorage.setItem('saand_token', data.token);
      return data.user;
    } catch (error) {
      const message = error.response?.data?.message || error.message || 'تعذر إنشاء الحساب';
      throw new Error(message);
    }
  };

  const fetchUserData = async () => {
    if (!token.value) return;
    try {
      const response = await api.get('/me');
      if (response.data?.user) {
        user.value = response.data.user;
        bookmarks.value = response.data.user.bookmarks || [];
        localStorage.setItem('saand_currentUser', JSON.stringify(response.data.user));
        localStorage.setItem('saand_bookmarks', JSON.stringify(bookmarks.value));
      }
    } catch (err) {}
  };

  const updateUserProfile = async (updatedFields) => {
    try {
      const response = await api.put('/profile', updatedFields);
      user.value = response.data.user;
      localStorage.setItem('saand_currentUser', JSON.stringify(user.value));
      return response.data.user;
    } catch (error) {
      const message = error.response?.data?.message || error.message || 'فشل تحديث البيانات';
      throw new Error(message);
    }
  };

  const logout = async () => {
    try {
      await api.post('/logout');
    } catch (err) {} finally {
      user.value = null;
      token.value = null;
      bookmarks.value = [];
      localStorage.removeItem('saand_currentUser');
      localStorage.removeItem('saand_token');
      localStorage.removeItem('saand_bookmarks');
    }
  };

  const toggleBookmark = async (articleId) => {
    if (!isAuthenticated.value) return;
    try {
      const response = await api.post(`/articles/${articleId}/bookmark`);
      bookmarks.value = response.data.bookmarks || [];
      localStorage.setItem('saand_bookmarks', JSON.stringify(bookmarks.value));
    } catch (err) {}
  };

  const isBookmarked = (id) => bookmarks.value.includes(id);

  const fetchAdminUsers = async () => {
    try {
      const response = await api.get('/admin/users');
      users.value = response.data.data || [];
    } catch (err) {}
  };

  const updateUserRole = async (userId, newRole) => {
    try {
      await api.put(`/admin/users/${userId}/role`, { role: newRole });
      const target = users.value.find(u => u.id === userId);
      if (target) target.role = newRole;
    } catch (err) {
      alert('فشل تحديث الصلاحية');
    }
  };

  const toggleUserStatus = async (userId) => {
    try {
      const response = await api.put(`/admin/users/${userId}/status`);
      const target = users.value.find(u => u.id === userId);
      if (target) target.status = response.data.statusText;
    } catch (err) {
      alert('فشل تعديل حالة الحساب');
    }
  };

  const deleteUser = async (userId) => {
    try {
      await api.delete(`/admin/users/${userId}`);
      users.value = users.value.filter(u => u.id !== userId);
    } catch (err) {
      alert('فشل حذف المستخدم');
    }
  };

  const saveQuizResult = async (res) => {
    if (isAuthenticated.value) {
      try {
        const response = await api.post(`/quizzes/${res.quizId}/submit`, {
          score: res.score,
          total: res.total,
          percentage: res.percentage,
        });
        completedQuizzes.value.unshift(response.data.data);
      } catch (err) {
        completedQuizzes.value.unshift(res);
      }
    } else {
      completedQuizzes.value.unshift(res);
    }
    localStorage.setItem('saand_completed_quizzes', JSON.stringify(completedQuizzes.value));
  };

  const fetchUserQuizResults = async () => {
    if (!isAuthenticated.value) return;
    try {
      const response = await api.get('/user/quiz-results');
      completedQuizzes.value = response.data.data || [];
      localStorage.setItem('saand_completed_quizzes', JSON.stringify(completedQuizzes.value));
    } catch (err) {}
  };

  return {
    user,
    users,
    token,
    isAuthenticated,
    userRole,
    isAdmin,
    isModerator,
    bookmarks,
    completedQuizzes,
    login,
    register,
    logout,
    fetchUserData,
    updateUserProfile,
    toggleBookmark,
    isBookmarked,
    fetchAdminUsers,
    updateUserRole,
    toggleUserStatus,
    deleteUser,
    saveQuizResult,
    fetchUserQuizResults
  };
});
