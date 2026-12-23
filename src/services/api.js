import axios from 'axios'

// توجيه الطلبات إلى سيرفر Laravel 12
const api = axios.create({
  baseURL: 'https://saand-khotta-1.onrender.com/api/v1',
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
  timeout: 10000,
})

// اعتراض الطلبات لحقن توكن المصادقة Sanctum تلقائياً
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('saand_token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  },
)

// التعامل مع انتهاء صلاحية الجلسة (401 Unauthorized)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('saand_token')
      localStorage.removeItem('saand_currentUser')
    }
    return Promise.reject(error)
  },
)

export default api
