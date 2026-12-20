import { defineStore } from 'pinia';
import { ref, computed } from 'vue';

// قاموس الترجمة
export const translations = {
  ar: {
    nav: {
      home: 'الرئيسية',
      articles: 'مكتبة التوعية',
      linkChecker: 'فحص الروابط',
      quizzes: 'الاختبارات',
      safetyGuide: 'دليل الاستجابة',
      sources: 'المصادر',
      adminDashboard: 'لوحة الإدارة',
      profile: 'الملف الشخصي',
      login: 'تسجيل الدخول',
      register: 'حساب جديد',
      logout: 'خروج'
    },
    common: {
      langSwitch: 'English',
      switchTheme: 'تبديل الوضع',
      backToTop: 'العودة للأعلى',
      rights: 'جميع الحقوق محفوظة © مشروع سند للتوعية الرقمية'
    }
  },
  en: {
    nav: {
      home: 'Home',
      articles: 'Awareness Library',
      linkChecker: 'Link Checker',
      quizzes: 'Quizzes',
      safetyGuide: 'Incident Guide',
      sources: 'Sources',
      adminDashboard: 'Admin Panel',
      profile: 'My Profile',
      login: 'Sign In',
      register: 'Sign Up',
      logout: 'Logout'
    },
    common: {
      langSwitch: 'العربية',
      switchTheme: 'Toggle Theme',
      backToTop: 'Back to Top',
      rights: 'All Rights Reserved © Saand Digital Safety Platform'
    }
  }
};

export const useLangStore = defineStore('lang', () => {
  const savedLang = localStorage.getItem('saand_lang');
  const locale = ref(savedLang || 'ar');

  const isRTL = computed(() => locale.value === 'ar');
  const dir = computed(() => (locale.value === 'ar' ? 'rtl' : 'ltr'));

  // تطبيق الاتجاه واللغة على كل من <html> و <body>
  const applyDirectionAndLang = () => {
    const targetDir = locale.value === 'ar' ? 'rtl' : 'ltr';

    // تطبيق على وسم html
    document.documentElement.setAttribute('lang', locale.value);
    document.documentElement.setAttribute('dir', targetDir);
    document.documentElement.dir = targetDir;

    // تطبيق على وسم body لتفادي أي تعارض في المتصفحات
    if (document.body) {
      document.body.setAttribute('dir', targetDir);
      document.body.dir = targetDir;
    }

    localStorage.setItem('saand_lang', locale.value);
  };

  const setLocale = (newLocale) => {
    locale.value = newLocale;
    applyDirectionAndLang();
  };

  const toggleLang = () => {
    setLocale(locale.value === 'ar' ? 'en' : 'ar');
  };

  const t = (path) => {
    const keys = path.split('.');
    let current = translations[locale.value];
    for (const key of keys) {
      if (!current || current[key] === undefined) {
        current = translations['ar'];
        for (const fallbackKey of keys) {
          if (!current || current[fallbackKey] === undefined) return path;
          current = current[fallbackKey];
        }
        return current;
      }
      current = current[key];
    }
    return current;
  };

  const initLang = () => {
    applyDirectionAndLang();
  };

  return {
    locale,
    isRTL,
    dir,
    setLocale,
    toggleLang,
    t,
    initLang
  };
});
