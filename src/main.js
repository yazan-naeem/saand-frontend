import { createApp } from 'vue';
import { createPinia } from 'pinia';
import App from './App.vue';
import router from './router';
import { useThemeStore } from './stores/theme';
import { useLangStore } from './stores/lang';
import { useContentStore } from './stores/content';
import { useAuthStore } from './stores/auth';

import './assets/styles/main.css';

const app = createApp(App);
const pinia = createPinia();

app.use(pinia);
app.use(router);

// 1. تهيئة الوضع الليلي
const themeStore = useThemeStore();
themeStore.initTheme();

// 2. تهيئة اللغة والاتجاه (RTL / LTR)
const langStore = useLangStore();
langStore.initLang();

// 3. جلب بيانات السيرفر الحية وتحديث بيانات المستخدم
const contentStore = useContentStore();
contentStore.initContent();

const authStore = useAuthStore();
authStore.fetchUserData();

app.mount('#app');
