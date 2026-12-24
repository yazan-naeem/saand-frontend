import axios from 'axios';

// توجيه الطلبات إلى سيرفرك الحي المرفوع على Render
const api = axios.create({
  baseURL: 'https://saand-khotta-1.onrender.com/api/v1',
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  timeout: 30000, // مهلة 30 ثانية تمنع أخطاء انقطاع الشبكة في السحابة
});

// اعتراض الطلبات لحقن توكن Sanctum تلقائياً
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('saand_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

// معالجة انتهاء الجلسة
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
