// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class', // تفعيل نمط الكلاس للوضع الليلي
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        saand: {
          dark: '#123B63',      // العناوين والشريط الداكن
          primary: '#1D5B87',   // الأزرار والروابط
          teal: '#167D9A',      // العناصر التفاعلية
          bg: '#F4F8FB',        // خلفية الصفحات العامة
          card: '#FFFFFF',      // البطاقات والنوافذ
          green: '#16845B',     // النجاح
          gray: '#64748B',      // النصوص الثانوية
          border: '#E2E8F0',    // الحدود والفواصل
          red: '#DC2626',       // التحذيرات
          orange: '#D97706',    // التنبيهات
        }
      },
      fontFamily: {
        sans: ['Cairo', 'Tajawal', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
