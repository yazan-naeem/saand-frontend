import axios from 'axios';

// 1. الفحص التلقائي للبيئة (هل المتصفح يعمل على جهازك المحلي؟)
const isLocalhost = typeof window !== 'undefined' && (
  window.location.hostname === 'localhost' ||
  window.location.hostname === '127.0.0.1' ||
  window.location.hostname.endsWith('.local')
);

// 2. التبديل الذكي بين رابط السيرفر المحلي ورابط Render السحابي
const getBaseUrl = () => {
  // إذا وُجد متغير بيئة مخصص في ملف .env
  if (import.meta.env && import.meta.env.VITE_API_BASE_URL) {
    return import.meta.env.VITE_API_BASE_URL;
  }
  // التبديل التلقائي
  return isLocalhost
    ? 'http://127.0.0.1:8000/api/v1'                   // مسار السيرفر المحلي (Localhost)
    : 'https://saand-khotta-1.onrender.com/api/v1';    // مسار سيرفر Render السحابي (Live Production)
};

// 3. إنشاء كائن Axios الموحد
const api = axios.create({
  baseURL: getBaseUrl(),
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  timeout: 30000,
});

// 4. اعتراض الطلبات لحقن توكن المصادقة Sanctum تلقائياً
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('saand_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

// 5. معالجة انتهاء الجلسة التلقائية
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('saand_token');
      localStorage.removeItem('saand_currentUser');
    }
    return Promise.reject(error);
  }
);

export default api;