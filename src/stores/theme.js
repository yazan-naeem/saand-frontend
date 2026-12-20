import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useThemeStore = defineStore('theme', () => {
  // فحص القيمة المحفوظة مسبقاً أو تفضيل نظام التشغيل
  const savedTheme = localStorage.getItem('saand_theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  const isDark = ref(savedTheme ? savedTheme === 'dark' : prefersDark);

  const applyTheme = () => {
    if (isDark.value) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('saand_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('saand_theme', 'light');
    }
  };

  const toggleTheme = () => {
    isDark.value = !isDark.value;
    applyTheme();
  };

  const initTheme = () => {
    applyTheme();
  };

  return {
    isDark,
    toggleTheme,
    initTheme
  };
});
